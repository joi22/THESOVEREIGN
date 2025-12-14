import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { toast } from "sonner@2.0.3";
import { supabase } from '../../utils/supabase/client';
import { Trash2 } from 'lucide-react';

interface Signature {
  id?: string;
  name: string;
  location: string;
  timestamp: string;
}

interface ManifestoProps {
  user?: any;
}

export const Manifesto = ({ user }: ManifestoProps) => {
  const [signatures, setSignatures] = useState<Signature[]>([]);
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [verification, setVerification] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const isAdmin = user?.email === 'harriscj@everdiligentconsulting.com';

  const checkServerHealth = async () => {
    try {
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/health`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      if (res.ok) {
        setServerStatus('online');
        return true;
      } else {
        setServerStatus('offline');
        return false;
      }
    } catch (error) {
      console.error("Server health check failed:", error);
      setServerStatus('offline');
      return false;
    }
  };

  const fetchSignatures = async () => {
    try {
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/manifesto`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      if (data.signatures) {
        setSignatures(data.signatures);
        setCount(data.count);
        setServerStatus('online');
      }
    } catch (error: any) {
      console.error("Failed to fetch manifesto:", error);
      console.error("Server URL:", `https://${projectId}.supabase.co/functions/v1/make-server-4240c378/manifesto`);
      console.error("Project ID:", projectId);
      
      setServerStatus('offline');
      
      // Show user-friendly error only once on initial load
      if (signatures.length === 0) {
        toast.error("Server offline. Please ensure Supabase Edge Function is deployed and running.");
      }
    }
  };

  useEffect(() => {
    // Check server health first
    checkServerHealth().then((isOnline) => {
      if (isOnline) {
        fetchSignatures();
      }
    });
    
    const interval = setInterval(fetchSignatures, 30000); // Poll every 30s
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id: string) => {
      if (!confirm("Remove this entry from the ledger?")) return;
      
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/manifesto/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${session?.access_token}`
            }
        });
        
        const data = await res.json();
        
        if (res.ok) {
            toast.success("Entry removed.");
            setSignatures(prev => prev.filter(s => s.id !== id));
            setCount(data.count);
        } else {
            throw new Error(data.error || "Delete failed");
        }
      } catch (error) {
          toast.error("Failed to delete entry.");
      }
  };

  const handleSign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location) return;

    if (verification.toLowerCase() !== 'sovereign') {
        toast.error("Verification failed. Type 'SOVEREIGN' to confirm.");
        return;
    }

    setLoading(true);

    try {
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/manifesto`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
            name, 
            location,
            // Honeypot field (should be empty)
            fax_number: (e.target as any).fax_number?.value 
        })
      });
      const data = await res.json();
      
      if (data.success) {
        toast.success("Declaration signed. You are now Sovereign.");
        setSignatures(prev => [data.signature, ...prev]);
        setCount(data.count);
        setHasSigned(true);
        setName('');
        setLocation('');
        setVerification('');
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to sign manifesto.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="manifesto" className="py-24 bg-stone-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-serif text-amber-500 mb-4"
          >
            The Declaration of Truth
          </motion.h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Stand with the free minds of the world. Sign the manifesto to declare your sovereignty and reject the narratives of control.
          </p>
          <div className="mt-6 text-4xl font-bold text-white tabular-nums">
            {count.toLocaleString()} <span className="text-lg text-amber-500 font-normal align-middle ml-2">Awakened Minds</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Sign Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-stone-900/50 border border-stone-800 p-8 rounded-xl backdrop-blur-sm relative"
          >
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-amber-500" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-amber-500" />
            
            <h3 className="text-2xl font-serif text-stone-200 mb-6">Sign the Ledger</h3>
            
            {hasSigned ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✍️</div>
                <h4 className="text-xl text-amber-500 font-bold mb-2">Signature Recorded</h4>
                <p className="text-stone-400">Your name has been etched into the sovereign archives.</p>
                <Button 
                  onClick={() => setHasSigned(false)} 
                  variant="link" 
                  className="text-stone-500 mt-4"
                >
                  Sign another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSign} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-wider text-stone-500">Name / Alias</label>
                  <Input 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="bg-stone-950/50 border-stone-800 text-amber-100 focus:border-amber-500/50 font-serif text-lg"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-wider text-stone-500">Location</label>
                  <Input 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, Country"
                    className="bg-stone-950/50 border-stone-800 text-amber-100 focus:border-amber-500/50 font-serif text-lg"
                    required
                  />
                </div>

                {/* Honeypot Field (Hidden) */}
                <input 
                    type="text" 
                    name="fax_number" 
                    className="hidden" 
                    autoComplete="off" 
                    tabIndex={-1}
                />

                <div className="space-y-2">
                  <label className="text-sm uppercase tracking-wider text-stone-500">Security Verification</label>
                  <Input 
                    value={verification}
                    onChange={(e) => setVerification(e.target.value)}
                    placeholder="Type 'SOVEREIGN' to confirm"
                    className="bg-stone-950/50 border-stone-800 text-amber-100 focus:border-amber-500/50 font-serif text-lg placeholder:text-stone-700"
                    required
                  />
                  <p className="text-xs text-stone-600">This confirms you are human.</p>
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-stone-950 font-bold py-6 text-lg tracking-widest uppercase"
                >
                  {loading ? "Signing..." : "Affirm Sovereignty"}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Wall of Sovereigns */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="h-[500px] overflow-hidden relative bg-stone-900/30 border border-stone-800 rounded-xl"
          >
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-stone-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-stone-950 to-transparent z-10 pointer-events-none" />
            
            <div className="p-6">
              <h3 className="text-xl font-serif text-stone-400 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Live Ledger
              </h3>
              
              <div className="space-y-4 overflow-y-auto h-[400px] pr-2 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent">
                {signatures.map((sig, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-between items-center border-b border-stone-800/50 pb-2"
                  >
                    <div>
                      <div className="text-amber-100/90 font-serif text-lg">{sig.name}</div>
                      <div className="text-stone-500 text-xs uppercase tracking-wider">{sig.location}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="text-stone-600 text-xs font-mono">
                        {new Date(sig.timestamp).toLocaleDateString()}
                        </div>
                        {isAdmin && sig.id && (
                            <button 
                                onClick={() => handleDelete(sig.id!)}
                                className="text-stone-600 hover:text-red-500 transition-colors p-1"
                                title="Delete Entry"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                  </motion.div>
                ))}
                {signatures.length === 0 && (
                  <div className="text-center text-stone-600 py-10">
                    Be the first to sign...
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};