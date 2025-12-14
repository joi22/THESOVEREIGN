import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import titleImage from "figma:asset/6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png";
import chessImage from "figma:asset/c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png";

// Golden crown hero banner
const heroImages = [
  titleImage,
  chessImage
];

export const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length > 1) {
      const timer = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, []);

  const scrollToContent = () => {
    const element = document.getElementById('features');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-transparent text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-800/80 via-stone-900/80 to-black/80 z-0" />
      
      {/* Animated Gradient Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent z-10"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Main Content */}
      <div className="container relative z-20 flex flex-col items-center px-4 text-center mt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
          whileHover={{ 
            scale: 1.02,
            filter: "drop-shadow(0 0 40px rgba(234, 179, 8, 0.2))"
          }}
          className="w-full max-w-5xl mb-12 relative group cursor-pointer z-30 pt-8"
        >
            {/* Justice Scale Ornament */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
                <motion.div 
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="relative"
                >
                    <div className="absolute inset-0 bg-yellow-500 blur-lg opacity-40 rounded-full" />
                    <Scale className="w-16 h-16 text-yellow-400 fill-yellow-600/20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" strokeWidth={1.5} />
                </motion.div>
            </div>

            {/* Majestic Frame Structure */}
            <div className="relative rounded-lg p-[4px] bg-gradient-to-b from-stone-800 to-stone-950 shadow-2xl ring-1 ring-white/10">
                
                {/* Outer Gold Rim */}
                <div className="rounded-[6px] p-[3px] bg-gradient-to-tr from-yellow-800 via-amber-300 to-yellow-800 shadow-[0_0_15px_rgba(234,179,8,0.15)]">
                    
                    {/* Main Dark Frame Body */}
                    <div className="rounded-[4px] p-2 md:p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-800 via-stone-950 to-black relative overflow-hidden border border-yellow-900/50">
                        
                        {/* Decorative Corner Flourishes */}
                        {/* Top Left */}
                        <div className="absolute top-0 left-0 w-20 h-20 border-t-[4px] border-l-[4px] border-yellow-500/80 rounded-tl-lg pointer-events-none z-20" />
                        <div className="absolute top-2 left-2 w-12 h-12 border-t-[1px] border-l-[1px] border-yellow-200/40 rounded-tl pointer-events-none z-20" />
                        
                        {/* Top Right */}
                        <div className="absolute top-0 right-0 w-20 h-20 border-t-[4px] border-r-[4px] border-yellow-500/80 rounded-tr-lg pointer-events-none z-20" />
                        <div className="absolute top-2 right-2 w-12 h-12 border-t-[1px] border-r-[1px] border-yellow-200/40 rounded-tr pointer-events-none z-20" />
                        
                        {/* Bottom Left */}
                        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-[4px] border-l-[4px] border-yellow-500/80 rounded-bl-lg pointer-events-none z-20" />
                        <div className="absolute bottom-2 left-2 w-12 h-12 border-b-[1px] border-l-[1px] border-yellow-200/40 rounded-bl pointer-events-none z-20" />
                        
                        {/* Bottom Right */}
                        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-[4px] border-r-[4px] border-yellow-500/80 rounded-br-lg pointer-events-none z-20" />
                        <div className="absolute bottom-2 right-2 w-12 h-12 border-b-[1px] border-r-[1px] border-yellow-200/40 rounded-br pointer-events-none z-20" />

                        {/* Inner Gold Bevel */}
                        <div className="rounded-[2px] p-[3px] bg-gradient-to-br from-yellow-300 via-amber-600 to-yellow-900 shadow-inner">
                            {/* Image Container */}
                            <div className="relative rounded-[1px] overflow-hidden bg-black shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] aspect-video">
                                {heroImages.map((img, index) => (
                                  <motion.img 
                                    key={`hero-image-${index}`}
                                    src={img} 
                                    alt="The Sovereign Standard" 
                                    className="absolute inset-0 w-full h-full object-cover bg-black z-10"
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ 
                                      opacity: index === currentImageIndex ? 1 : 0,
                                      scale: index === currentImageIndex ? 1 : 1.05
                                    }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                  />
                                ))}
                                
                                {/* Golden Sheen Overlay */}
                                <motion.div 
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-100/10 to-transparent skew-x-12 z-20"
                                initial={{ x: '-100%' }}
                                animate={{ x: '200%' }}
                                transition={{ repeat: Infinity, repeatDelay: 5, duration: 2.5, ease: "easeInOut" }}
                                />
                                
                                {/* Cinematic Vignette */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 z-20 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="space-y-6 max-w-2xl"
        >
          <motion.h1 
            className="text-4xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 drop-shadow-sm"
            animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: '200% auto' }}
          >
            Reclaim Your Sovereignty
          </motion.h1>
          
          <p className="text-lg md:text-2xl text-stone-300 font-light leading-relaxed">
            Join the movement of free thinkers. Uncover hidden history, master economic truth, and forge a champion mindset.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(202,138,4,0.3)] hover:shadow-[0_0_40px_rgba(202,138,4,0.6)] relative overflow-hidden group"
                onClick={() => window.open('http://www.youtube.com/@TheSovereignStandard', '_blank')}
              >
                <span className="relative z-10">Subscribe on YouTube</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-yellow-600/50 bg-stone-900/50 backdrop-blur-sm text-yellow-500 hover:bg-yellow-900/20 hover:text-yellow-400 font-semibold text-lg px-8 py-6 rounded-full transition-all duration-300"
                onClick={scrollToContent}
              >
                Explore the Truth
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 z-20 cursor-pointer p-2 rounded-full bg-stone-800/50 backdrop-blur hover:bg-stone-700/50 transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToContent}
        whileHover={{ scale: 1.2, backgroundColor: "rgba(234, 179, 8, 0.2)" }}
      >
        <ChevronDown className="w-8 h-8 text-yellow-500" />
      </motion.div>
    </section>
  );
};