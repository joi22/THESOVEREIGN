import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, Lock, ShieldCheck, Database, Radio } from 'lucide-react';

interface JoinMovementProps {
  onJoin: () => void;
}

export const JoinMovement = ({ onJoin }: JoinMovementProps) => {
  return (
    <section id="intel" className="py-24 bg-transparent text-white relative overflow-hidden">
      {/* Dynamic Background - made semi-transparent for global particles */}
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm z-0" />
      
      {/* Animated Light Beam */}
      <motion.div 
        className="absolute top-0 left-1/2 w-full h-full bg-gradient-to-b from-amber-500/5 via-transparent to-transparent -translate-x-1/2 blur-3xl pointer-events-none z-0" 
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="container px-4 mx-auto max-w-5xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-stone-800/80 border border-amber-500/20 rounded-3xl p-8 md:p-16 relative overflow-hidden shadow-2xl backdrop-blur-md"
        >
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 mb-8">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-bold tracking-widest uppercase">Clearance Level: Restricted</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white relative z-10">
            Access the Sovereign Network
          </h2>
          <p className="text-lg text-stone-300 mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
            The Sovereign Archives, Live Intel Feed, and Classified Briefings are protected behind our encryption layer. 
            Establish your identity to bypass the information blockade and access the truth.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto text-left">
            <div className="bg-stone-900/50 p-4 rounded-xl border border-stone-700/50">
                <Database className="w-8 h-8 text-amber-500 mb-3" />
                <h3 className="font-bold text-white mb-1">Sovereign Archives</h3>
                <p className="text-sm text-stone-400">Uncensored documents and historical records.</p>
            </div>
            <div className="bg-stone-900/50 p-4 rounded-xl border border-stone-700/50">
                <Radio className="w-8 h-8 text-amber-500 mb-3" />
                <h3 className="font-bold text-white mb-1">Intel Feed</h3>
                <p className="text-sm text-stone-400">Real-time field reports from operatives.</p>
            </div>
             <div className="bg-stone-900/50 p-4 rounded-xl border border-stone-700/50">
                <ShieldCheck className="w-8 h-8 text-amber-500 mb-3" />
                <h3 className="font-bold text-white mb-1">Secure Status</h3>
                <p className="text-sm text-stone-400">Verified sovereign identity badge.</p>
            </div>
          </div>

          <Button 
            onClick={onJoin}
            size="lg" 
            className="bg-amber-600 hover:bg-amber-500 text-black font-bold h-16 px-10 rounded-xl text-xl shadow-lg hover:shadow-amber-600/20 transition-all w-full md:w-auto"
          >
            Initialize Uplink <ArrowRight className="ml-2 w-6 h-6" />
          </Button>

          <p className="mt-8 text-sm text-stone-500 relative z-10 flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> 
            System Online • Encrypted Connection Secure
          </p>
        </motion.div>
      </div>
    </section>
  );
};
