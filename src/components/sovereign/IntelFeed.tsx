import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { ExternalLink, AlertCircle, FileText, Video, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { supabase } from '../../utils/supabase/client';

interface IntelItem {
  id: string;
  title: string;
  category: string;
  content: string;
  date: string;
  status?: 'pending' | 'approved' | 'rejected';
  author?: string;
  authorEmail?: string;
}

export const IntelFeed = () => {
  const [items, setItems] = useState<IntelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<IntelItem | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  
  // Embla Carousel Setup
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: false, 
    align: 'start',
    dragFree: false,
    containScroll: 'trimSnaps'
  });

  const ITEMS_PER_PAGE = 4;

  // Track current slide
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentPage(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const canScrollPrev = emblaApi?.canScrollPrev() ?? false;
  const canScrollNext = emblaApi?.canScrollNext() ?? false;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        scrollPrev();
      } else if (event.key === 'ArrowRight') {
        scrollNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrollPrev, scrollNext]);

  useEffect(() => {
    const fetchIntel = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const authToken = session?.access_token || publicAnonKey;
        
        if (session?.user?.email) {
          setUserEmail(session.user.email);
        }

        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel`, {
          headers: { 'Authorization': `Bearer ${authToken}` }
        });
        
        const data = await res.json();
        
        if (data.feed) {
          setItems(data.feed);
        }
        
        if (data.isAdmin) {
          setIsAdmin(true);
        }
      } catch (error) {
        console.error("Failed to fetch intel", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIntel();
  }, []);

  const handleDeleteReport = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!confirm("Delete this field report? This action cannot be undone.")) return;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`,
          'Content-Type': 'application/json'
        }
      });

      if (res.ok) {
        setItems(prev => prev.filter(item => item.id !== id));
        if (selectedItem?.id === id) {
          setSelectedItem(null);
        }
      } else {
        const error = await res.json();
        alert(`Failed to delete: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Error deleting report:", error);
      alert("Failed to delete report");
    }
  };

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'legal': return <FileText className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      case 'alert': return <AlertCircle className="w-4 h-4" />;
      default: return <ExternalLink className="w-4 h-4" />;
    }
  };

  const getColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'legal': return "text-blue-400 border-blue-400/20 bg-blue-400/10";
      case 'alert': return "text-red-400 border-red-400/20 bg-red-400/10";
      case 'video': return "text-purple-400 border-purple-400/20 bg-purple-400/10";
      default: return "text-amber-400 border-amber-400/20 bg-amber-400/10";
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="text-yellow-400 border-yellow-400/20 bg-yellow-400/10 text-[10px]">PENDING</Badge>;
      case 'approved':
        return <Badge variant="outline" className="text-green-400 border-green-400/20 bg-green-400/10 text-[10px]">APPROVED</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="text-red-400 border-red-400/20 bg-red-400/10 text-[10px]">REJECTED</Badge>;
      default:
        return null;
    }
  };

  // Calculate pagination - group items into pages
  const pages: IntelItem[][] = [];
  for (let i = 0; i < items.length; i += ITEMS_PER_PAGE) {
    pages.push(items.slice(i, i + ITEMS_PER_PAGE));
  }
  const totalPages = pages.length;

  return (
    <section className="py-20 bg-stone-900 border-y border-stone-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-serif text-white mb-2">Sovereign Intel</h2>
            <p className="text-stone-400">Declassified updates from the front lines.</p>
            {userEmail && !isAdmin && (
              <p className="text-xs text-stone-600 mt-2">
                💡 View your submitted reports in the <a href="/dashboard" className="text-amber-500 hover:underline">Dashboard</a>
              </p>
            )}
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-2 text-xs font-mono text-stone-500 uppercase tracking-widest">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Live Feed Active
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-6">
             {[1,2,3,4].map(i => (
               <div key={i} className="h-64 bg-stone-800/50 rounded-lg animate-pulse" />
             ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-stone-800 rounded-lg">
            <p className="text-stone-500">No active intelligence reports found.</p>
          </div>
        ) : (
          <>
            {/* Embla Carousel Container */}
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {pages.map((pageItems, pageIndex) => (
                  <div 
                    key={pageIndex} 
                    className="flex-[0_0_100%] min-w-0 px-1"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      {pageItems.map((item, itemIndex) => (
                        <motion.div 
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: itemIndex * 0.05 }}
                          className="bg-stone-950 border border-stone-800 p-6 rounded-lg hover:border-amber-500/30 transition-colors group cursor-pointer"
                          onClick={() => setSelectedItem(item)}
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className={`${getColor(item.category)} uppercase tracking-wider text-[10px]`}>
                                <span className="mr-1">{getIcon(item.category)}</span>
                                {item.category}
                              </Badge>
                              {isAdmin && getStatusBadge(item.status)}
                            </div>
                            <span className="text-stone-600 text-xs font-mono">
                              {new Date(item.date).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-stone-200 mb-3 group-hover:text-amber-500 transition-colors">
                            {item.title}
                          </h3>
                          
                          <p className="text-stone-400 text-sm leading-relaxed line-clamp-3">
                            {item.content}
                          </p>

                          <div className="mt-4 pt-4 border-t border-stone-900 flex justify-between items-center">
                            <button 
                              className="text-xs text-stone-500 hover:text-amber-500 uppercase tracking-widest transition-colors flex items-center gap-1"
                            >
                              Read Transmission <ExternalLink className="w-3 h-3" />
                            </button>
                            
                            {isAdmin && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-400 hover:text-red-300 hover:bg-red-400/10 h-8 px-2"
                                onClick={(e) => handleDeleteReport(item.id, e)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Swipe Hint - Only show on first page on mobile */}
            {currentPage === 0 && canScrollNext && (
              <div className="md:hidden flex items-center justify-center gap-2 mt-6 text-xs text-stone-600 animate-pulse">
                <ChevronLeft className="w-3 h-3" />
                <span>Swipe to navigate</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            )}
          </>
        )}
        
        <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
            <DialogContent className="bg-stone-950 border-stone-800 text-stone-200 max-w-2xl max-h-[80vh] overflow-y-auto" aria-describedby={undefined}>
                {selectedItem && (
                    <>
                        <DialogHeader>
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <Badge variant="outline" className={`${getColor(selectedItem.category)} uppercase tracking-wider text-[10px]`}>
                                    <span className="mr-1">{getIcon(selectedItem.category)}</span>
                                    {selectedItem.category}
                                </Badge>
                                {isAdmin && getStatusBadge(selectedItem.status)}
                                <span className="text-stone-500 text-xs font-mono">
                                    {new Date(selectedItem.date).toLocaleString()}
                                </span>
                            </div>
                            <div className="flex items-start justify-between gap-4">
                              <DialogTitle className="text-2xl font-serif text-white mb-4">{selectedItem.title}</DialogTitle>
                              {isAdmin && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                                  onClick={(e) => handleDeleteReport(selectedItem.id, e)}
                                >
                                  <Trash2 className="w-4 h-4 mr-1" />
                                  Delete
                                </Button>
                              )}
                            </div>
                            {isAdmin && selectedItem.authorEmail && (
                              <p className="text-xs text-stone-500 mb-2">
                                Submitted by: {selectedItem.author || selectedItem.authorEmail}
                              </p>
                            )}
                        </DialogHeader>
                        <div className="prose prose-invert prose-stone max-w-none text-sm leading-relaxed whitespace-pre-wrap">
                            {selectedItem.content}
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>

        {/* Pagination Controls - Only show if there are items */}
        {items.length > 0 && totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <Button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              variant="outline"
              size="sm"
              className="border-stone-700 text-stone-400 hover:bg-stone-800 hover:text-white disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-stone-500 font-mono">
                Page <span className="text-amber-500 font-bold">{currentPage + 1}</span> of <span className="text-white">{totalPages}</span>
              </span>
              <span className="text-xs text-stone-600">|</span>
              <span className="text-xs text-stone-600">
                {items.length} total {items.length === 1 ? 'report' : 'reports'}
              </span>
            </div>

            <Button
              onClick={scrollNext}
              disabled={!canScrollNext}
              variant="outline"
              size="sm"
              className="border-stone-700 text-stone-400 hover:bg-stone-800 hover:text-white disabled:opacity-30"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
