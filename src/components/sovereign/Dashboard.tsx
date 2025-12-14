import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { toast } from "sonner@2.0.3";
import { Download, FileText, Shield, User, LogOut, Send, Check, X, Clock, Trash2, Upload, Video, Plus, Youtube, AlertCircle, Crown } from 'lucide-react';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Label } from "../ui/label";

interface DashboardProps {
  user: any;
  onLogout: () => void;
}

export const Dashboard = ({ user, onLogout }: DashboardProps) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [content, setContent] = useState('');
  const [posting, setPosting] = useState(false);
  const [pendingItems, setPendingItems] = useState<any[]>([]);
  const [archives, setArchives] = useState<any[]>([]);
  const [briefings, setBriefings] = useState<any[]>([]);
  const [myReports, setMyReports] = useState<any[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Briefing Form State
  const [briefingTitle, setBriefingTitle] = useState('');
  const [briefingContent, setBriefingContent] = useState('');
  const [briefingVideo, setBriefingVideo] = useState('');
  const [isBriefingDialogOpen, setIsBriefingDialogOpen] = useState(false);

  // Pagination State for Intel Feed
  const [intelPage, setIntelPage] = useState(1);
  const INTEL_PER_PAGE = 4;

  const ADMIN_EMAIL = 'harriscj@everdiligentconsulting.com';
  const isAdmin = user?.email === ADMIN_EMAIL;

  const fetchBriefings = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/briefings`, {
        headers: { 
          'Authorization': `Bearer ${session?.access_token}` 
        }
      });
      const data = await res.json();
      if (data.briefings) {
        setBriefings(data.briefings);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchArchives = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/archives`, {
        headers: { 
          'Authorization': `Bearer ${session?.access_token}` 
        }
      });
      const data = await res.json();
      if (data.files) {
        setArchives(data.files);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPending = async () => {
    if (!isAdmin) return;
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel`, {
        headers: { 
          'Authorization': `Bearer ${session?.access_token}` 
        }
      });
      const data = await res.json();
      if (data.feed) {
        setPendingItems(data.feed.filter((i: any) => i.status === 'pending'));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchMyReports = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel/user/${user.id}`, {
        headers: { 
          'Authorization': `Bearer ${session?.access_token}` 
        }
      });
      const data = await res.json();
      if (data.reports) {
        setMyReports(data.reports);
      }
    } catch (e) {
      console.error("Error fetching my reports:", e);
    }
  };

  React.useEffect(() => {
    fetchPending();
    fetchArchives();
    fetchBriefings();
    fetchMyReports();
  }, [user]);

  const handlePostBriefing = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/briefings`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${session?.access_token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
            title: briefingTitle, 
            content: briefingContent, 
            videoUrl: briefingVideo 
        })
      });

      if (res.ok) {
        toast.success("Briefing issued successfully.");
        setBriefingTitle('');
        setBriefingContent('');
        setBriefingVideo('');
        setIsBriefingDialogOpen(false);
        fetchBriefings();
      } else {
        throw new Error("Failed to issue briefing");
      }
    } catch (error) {
        toast.error("Briefing failed.");
    }
  };

  const handleDeleteBriefing = async (id: string) => {
      if (!confirm("Delete this classified briefing?")) return;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/briefings/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${session?.access_token}`
            }
        });
        if (res.ok) {
            toast.success("Briefing deleted.");
            fetchBriefings();
        }
      } catch (error) {
          toast.error("Failed to delete briefing.");
      }
  };

  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        let videoId = '';
        if (url.includes('v=')) videoId = url.split('v=')[1].split('&')[0];
        else if (url.includes('youtu.be/')) videoId = url.split('youtu.be/')[1];
        
        return `https://www.youtube.com/embed/${videoId}`;
    }
    return null; // Only support YouTube for embeds for now
  };

  const handleArchiveUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
        toast.error("File size limit exceeded (Max 50MB)");
        return;
    }

    const toastId = toast.loading("Initiating secure upload...");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      // Step 1: Get Signed Upload Token
      const tokenRes = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/archives/upload-token`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${session?.access_token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ filename: file.name })
      });

      const tokenData = await tokenRes.json();
      
      if (!tokenRes.ok) {
        throw new Error(tokenData.error || "Failed to get upload authorization");
      }

      toast.loading("Transmitting data to archives...", { id: toastId });

      // Step 2: Upload directly to Storage using the token
      // We use the client-side uploadToSignedUrl to bypass Edge Function body limits
      const { error: uploadError } = await supabase.storage
        .from(tokenData.bucket)
        .uploadToSignedUrl(tokenData.path, tokenData.token, file);

      if (uploadError) {
        throw uploadError;
      }

      toast.success("File archived securely.", { id: toastId });
      fetchArchives();

    } catch (error: any) {
        console.error(error);
        toast.error(error.message || "Archive upload failed.", { id: toastId });
    }
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleArchiveDelete = async (name: string) => {
      if (!confirm(`Permanently delete ${name} from the archives?`)) return;

      try {
        const { data: { session } } = await supabase.auth.getSession();
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/archives/${name}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${session?.access_token}`
            }
        });

        if (res.ok) {
            toast.success("File purged from archives.");
            fetchArchives();
        } else {
            throw new Error("Delete failed");
        }
      } catch (error) {
          toast.error("Failed to delete file.");
      }
  };

  const handleArchiveDownload = async (name: string) => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/archives/${name}/download`, {
            headers: {
                'Authorization': `Bearer ${session?.access_token}`
            }
        });
        const data = await res.json();
        
        if (data.url) {
            window.open(data.url, '_blank');
        } else {
            throw new Error("Download failed");
        }
      } catch (error) {
          toast.error("Failed to retrieve file.");
      }
  };

  const handleModeration = async (id: string, status: 'approved' | 'rejected') => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel/${id}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });
      
      if (res.ok) {
        toast.success(`Intel ${status}`);
        fetchPending();
      }
    } catch (error) {
      toast.error("Moderation failed");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
    toast.success("Session terminated. Stay vigilant.");
  };

  const handleSubmitIntel = async (e: React.FormEvent) => {
    e.preventDefault();
    setPosting(true);

    // Validation
    if (title.length > 100) {
      toast.error("Subject title exceeds 100 character limit.");
      setPosting(false);
      return;
    }
    if (content.length > 3000) {
      toast.error("Report content exceeds 3000 character limit.");
      setPosting(false);
      return;
    }

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`, // Use user token
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, category, content })
      });
      const data = await res.json();
      
      if (res.ok) {
        if (data.status === 'approved') {
          toast.success("Intel transmitted and verified.");
        } else {
          toast.success("Intel transmitted. Awaiting command verification.");
        }
        setTitle('');
        setContent('');
        fetchMyReports(); // Refresh the reports list
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      toast.error(error.message || "Transmission failed.");
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteReport = async (id: string) => {
    if (!confirm("Delete this field report? This action cannot be undone.")) return;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/intel/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${session?.access_token}`
        }
      });
      
      if (res.ok) {
        toast.success("Report deleted successfully.");
        fetchMyReports();
        if (isAdmin) fetchPending(); // Refresh pending list if admin
      } else {
        const data = await res.json();
        throw new Error(data.error);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete report.");
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif text-amber-500 mb-2">Sovereign Command</h1>
            <p className="text-stone-400">Welcome back, {user.email}</p>
          </div>
          <Button 
            onClick={handleLogout}
            variant="outline" 
            className="border-stone-700 text-stone-400 hover:text-white hover:bg-stone-800"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Terminate Session
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area - The Archives */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-amber-500" />
                    The Archives (Classified)
                </h2>
                {isAdmin && (
                    <>
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleArchiveUpload}
                        />
                        <Button 
                            variant="outline" 
                            size="sm"
                            className="border-amber-500/50 text-amber-500 hover:bg-amber-950 hover:text-amber-400"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <Upload className="w-4 h-4 mr-2" /> Upload File
                        </Button>
                    </>
                )}
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {archives.length > 0 ? (
                    archives.map((doc, i) => (
                    <div key={i} className="bg-stone-950 p-4 rounded-lg border border-stone-800 hover:border-amber-500/30 group transition-all relative">
                        <div className="flex justify-between items-start mb-3">
                        <div className="p-2 bg-stone-900 rounded text-amber-500 group-hover:text-amber-400">
                            <FileText className="w-6 h-6" />
                        </div>
                        <Badge variant="secondary" className="bg-stone-900 text-stone-500">
                            {doc.metadata?.mimetype?.split('/')[1]?.toUpperCase() || 'FILE'}
                        </Badge>
                        </div>
                        <h3 className="text-stone-200 font-medium mb-1 truncate pr-6" title={doc.name}>{doc.name}</h3>
                        <p className="text-stone-500 text-sm mb-4">
                            {(doc.metadata?.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <div className="flex gap-2">
                            <Button 
                                variant="ghost" 
                                className="flex-1 justify-between text-stone-400 hover:text-amber-500 hover:bg-stone-900 border border-stone-800"
                                onClick={() => handleArchiveDownload(doc.name)}
                            >
                                Access File <Download className="w-4 h-4" />
                            </Button>
                            {isAdmin && (
                                <Button
                                    variant="ghost"
                                    className="px-2 text-stone-500 hover:text-red-500 hover:bg-red-950/30 border border-stone-800"
                                    onClick={() => handleArchiveDelete(doc.name)}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            )}
                        </div>
                    </div>
                    ))
                ) : (
                    <div className="col-span-full py-12 text-center text-stone-500 border border-dashed border-stone-800 rounded-lg">
                        <p>Archives are currently empty.</p>
                    </div>
                )}
              </div>
            </section>

            {/* Admin Moderation Queue */}
            {isAdmin && pendingItems.length > 0 && (
              <section className="bg-stone-900/50 border border-amber-500/30 rounded-xl p-6 backdrop-blur-sm">
                 <h2 className="text-xl font-serif text-amber-500 mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Incoming Intelligence ({pendingItems.length})
                </h2>
                <div className="space-y-4">
                  {pendingItems.map((item) => (
                    <div key={item.id} className="bg-stone-950 p-4 rounded-lg border border-stone-800">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="border-stone-700 text-stone-400">{item.category}</Badge>
                        <span className="text-xs text-stone-500 font-mono">{new Date(item.date).toLocaleString()}</span>
                      </div>
                      <h3 className="font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-stone-400 text-sm mb-4">{item.content}</p>
                      <div className="flex gap-2 justify-end">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-stone-700 text-stone-400 hover:bg-stone-900 hover:text-stone-300"
                          onClick={() => handleDeleteReport(item.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-red-900 text-red-500 hover:bg-red-950 hover:text-red-400"
                          onClick={() => handleModeration(item.id, 'rejected')}
                        >
                          <X className="w-4 h-4 mr-2" /> Reject
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-green-900 text-green-100 hover:bg-green-800"
                          onClick={() => handleModeration(item.id, 'approved')}
                        >
                          <Check className="w-4 h-4 mr-2" /> Verify
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

             <section className="bg-stone-900/50 border border-stone-800 rounded-xl p-6 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
                <div className="flex justify-between items-center mb-6 relative z-10">
                    <h2 className="text-xl font-serif text-white flex items-center gap-2">
                        Exclusive Briefings
                    </h2>
                    {isAdmin && (
                        <Dialog open={isBriefingDialogOpen} onOpenChange={setIsBriefingDialogOpen}>
                            <DialogTrigger asChild>
                                <Button size="sm" variant="outline" className="border-amber-500/50 text-amber-500 hover:bg-amber-950 hover:text-amber-400">
                                    <Plus className="w-4 h-4 mr-2" /> Issue Briefing
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-stone-950 border-stone-800 text-white">
                                <DialogHeader>
                                    <DialogTitle>Issue Classified Briefing</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handlePostBriefing} className="space-y-4 pt-4">
                                    <div className="space-y-2">
                                        <Label>Briefing Title</Label>
                                        <Input 
                                            placeholder="e.g. Operation Sovereign Dawn" 
                                            className="bg-stone-900 border-stone-800"
                                            value={briefingTitle}
                                            onChange={e => setBriefingTitle(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Video Embed URL (Optional)</Label>
                                        <Input 
                                            placeholder="YouTube URL..." 
                                            className="bg-stone-900 border-stone-800"
                                            value={briefingVideo}
                                            onChange={e => setBriefingVideo(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Briefing Content</Label>
                                        <Textarea 
                                            placeholder="Briefing details..." 
                                            className="bg-stone-900 border-stone-800 min-h-[100px]"
                                            value={briefingContent}
                                            onChange={e => setBriefingContent(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                                        Issue Order
                                    </Button>
                                </form>
                            </DialogContent>
                        </Dialog>
                    )}
                </div>

                {briefings.length > 0 ? (
                    <div className="space-y-8 relative z-10">
                        {briefings.map((briefing) => {
                            const embedUrl = getEmbedUrl(briefing.videoUrl);
                            return (
                                <div key={briefing.id} className="bg-stone-950 border border-stone-800 rounded-lg overflow-hidden group">
                                    {embedUrl ? (
                                        <div className="aspect-video bg-black relative">
                                            <iframe 
                                                src={embedUrl} 
                                                className="w-full h-full" 
                                                allowFullScreen 
                                                title={briefing.title}
                                            />
                                        </div>
                                    ) : briefing.videoUrl && (
                                         <div className="p-4 bg-stone-900 border-b border-stone-800 flex items-center gap-3 text-stone-400">
                                            <Video className="w-5 h-5 text-amber-500" />
                                            <span className="text-sm">Video Link: <a href={briefing.videoUrl} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{briefing.videoUrl}</a></span>
                                         </div>
                                    )}
                                    
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-white mb-2">{briefing.title}</h3>
                                                <p className="text-xs text-stone-500 font-mono">Issued: {new Date(briefing.date).toLocaleString()}</p>
                                            </div>
                                            {isAdmin && (
                                                <Button 
                                                    size="sm" 
                                                    variant="ghost" 
                                                    className="text-stone-500 hover:text-red-500"
                                                    onClick={() => handleDeleteBriefing(briefing.id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>
                                        <div className="prose prose-invert prose-stone max-w-none text-sm text-stone-300">
                                            {briefing.content.split('\n').map((line: string, i: number) => (
                                                <p key={i}>{line}</p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="aspect-video bg-stone-950 rounded-lg border border-stone-800 flex items-center justify-center text-stone-500 flex-col gap-4 relative z-10">
                        <div className="w-16 h-16 rounded-full bg-stone-900 flex items-center justify-center border border-stone-800">
                            <Shield className="w-8 h-8 text-stone-700" />
                        </div>
                        <p>No active briefings available for your clearance level.</p>
                    </div>
                )}
             </section>
          </div>

          {/* Sidebar - Profile & Intel Submission */}
          <div className="space-y-8">
            <div className="bg-stone-950 border border-stone-800 rounded-xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white font-serif text-2xl shadow-lg shadow-amber-900/20">
                    {user.email[0].toUpperCase()}
                </div>
                <div>
                    <div className="text-xs text-stone-500 uppercase tracking-widest mb-1">Status</div>
                    <div className="text-white font-bold">Verified Sovereign</div>
                    <div className="text-xs text-green-500 mt-1">● Online</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm py-2 border-b border-stone-900">
                    <span className="text-stone-500">Member ID</span>
                    <span className="text-stone-300 font-mono">{user.id.slice(0, 8)}...</span>
                </div>
                 <div className="flex justify-between text-sm py-2 border-b border-stone-900">
                    <span className="text-stone-500">Clearance</span>
                    <span className={`font-bold ${isAdmin ? 'text-red-500' : 'text-amber-500'}`}>
                      {isAdmin ? 'Level 5 (Admin)' : 'Level 1'}
                    </span>
                </div>
              </div>
            </div>

            {/* Intel Submission Form (Everyone) */}
            <div className="bg-stone-900/50 border border-stone-800 rounded-xl p-6 backdrop-blur-sm">
              <h2 className="text-lg font-serif text-white mb-4 flex items-center gap-2">
                <Send className="w-4 h-4 text-amber-500" />
                Submit Field Report
              </h2>
              <form onSubmit={handleSubmitIntel} className="space-y-4">
                <div className="space-y-2">
                  <Input 
                    placeholder="Subject / Title" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="bg-stone-900 border-stone-800"
                    required
                    maxLength={100}
                  />
                </div>
                <div className="space-y-2">
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="bg-stone-900 border-stone-800">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent className="bg-stone-900 border-stone-800 text-white">
                      <SelectItem value="General">General Intel</SelectItem>
                      <SelectItem value="Legal">Legal Update</SelectItem>
                      <SelectItem value="Alert">Red Alert</SelectItem>
                      <SelectItem value="Video">Video Drop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-stone-500">Report Details</span>
                    <span className={`text-xs ${content.length >= 3000 ? 'text-red-500 font-bold' : 'text-stone-500'}`}>
                      {content.length}/3000
                    </span>
                  </div>
                  <Textarea 
                    placeholder="Report details..." 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className={`bg-stone-900 border-stone-800 min-h-[100px] ${content.length >= 3000 ? 'border-red-500/50 focus-visible:ring-red-500/50' : ''}`}
                    required
                    maxLength={3000}
                  />
                  {content.length >= 3000 && (
                    <div className="flex items-center gap-2 mt-1 text-red-500 text-xs animate-in fade-in slide-in-from-top-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Maximum transmission length reached. Capability restricted.</span>
                    </div>
                  )}
                </div>
                <Button 
                  type="submit" 
                  disabled={posting}
                  className="w-full bg-stone-800 hover:bg-stone-700 text-white"
                >
                  {posting ? "Transmitting..." : "Upload Intel"}
                </Button>
                {!isAdmin && (
                  <p className="text-xs text-stone-500 text-center flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" /> Subject to verification
                  </p>
                )}
              </form>
            </div>

            {/* My Reports List */}
            <div className="bg-stone-900/50 border border-stone-800 rounded-xl p-6 backdrop-blur-sm">
              <h2 className="text-lg font-serif text-white mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-500" />
                My Field Reports ({myReports.length})
              </h2>
              {myReports.length > 0 ? (
                <div className="space-y-4">
                  {myReports.map((report) => (
                    <div key={report.id} className="bg-stone-950 p-4 rounded-lg border border-stone-800">
                      <div className="flex justify-between items-start mb-2">
                        <Badge 
                          variant="outline" 
                          className={`border-stone-700 ${
                            report.status === 'approved' ? 'text-green-500' : 
                            report.status === 'rejected' ? 'text-red-500' : 
                            'text-amber-500'
                          }`}
                        >
                          {report.category} • {report.status}
                        </Badge>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-stone-500 font-mono">{new Date(report.date).toLocaleString()}</span>
                          {isAdmin && (
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="h-6 px-2 text-stone-500 hover:text-red-500 hover:bg-red-950/30"
                              onClick={() => handleDeleteReport(report.id)}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <h3 className="font-bold text-white mb-2">{report.title}</h3>
                      <p className="text-stone-400 text-sm line-clamp-3">{report.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-stone-500 border border-dashed border-stone-800 rounded-lg">
                  <p className="text-sm">No field reports submitted yet.</p>
                  <p className="text-xs mt-2">Submit your first report above to get started.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};