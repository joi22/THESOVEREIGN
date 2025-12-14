#!/bin/bash

# Fix Images - Update Source Code and Rebuild
# Run this on your sovray-prd VM

set -e

echo "🔧 Fixing image references in source code..."

# Update App.tsx
cat > ~/sovray/App.tsx << 'EOF'
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Stats } from './components/Stats';
import { JoinMovement } from './components/JoinMovement';
import { Tribute } from './components/sovereign/Tribute';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Particles } from './components/Particles';
import { Manifesto } from './components/sovereign/Manifesto';
import { IntelFeed } from './components/sovereign/IntelFeed';
import { Dashboard } from './components/sovereign/Dashboard';
import { AuthModal } from './components/auth/AuthModal';
import { ResetPassword } from './components/auth/ResetPassword';
import { Button } from './components/ui/button';
import { User } from 'lucide-react';
import { Toaster } from "./components/ui/sonner";
import { supabase } from './utils/supabase/client';
// Logo image stored in public folder
const logoImage = "/logo.png";

const App = () => {
  const [user, setUser] = useState<any>(null);
  const [view, setView] = useState<'home' | 'dashboard' | 'reset-password'>('home');
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    // Set page title
    document.title = 'The Sovereign Standard';
    
    // Set favicon using the actual logo image
    const setFavicon = async () => {
      // Remove existing favicons
      const existingLinks = document.querySelectorAll("link[rel*='icon']");
      existingLinks.forEach(link => link.remove());
      
      // Create an image element to load the logo
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        // Create a canvas to convert the image
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        if (ctx) {
          // Draw the image on canvas
          ctx.drawImage(img, 0, 0, 64, 64);
          
          // Convert canvas to data URL
          const faviconUrl = canvas.toDataURL('image/png');
          
          // Create favicon link
          const link = document.createElement('link');
          link.type = 'image/png';
          link.rel = 'icon';
          link.href = faviconUrl;
          document.getElementsByTagName('head')[0].appendChild(link);
          
          // Also add apple-touch-icon
          const appleTouchIcon = document.createElement('link');
          appleTouchIcon.rel = 'apple-touch-icon';
          appleTouchIcon.href = faviconUrl;
          document.getElementsByTagName('head')[0].appendChild(appleTouchIcon);
        }
      };
      
      img.onerror = () => {
        // Fallback to SVG crown if image fails to load
        const svgFavicon = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#d97706;stop-opacity:1" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="#1c1917"/>
            <path d="M50 25 L60 45 L80 40 L70 60 L85 75 L50 70 L15 75 L30 60 L20 40 L40 45 Z" 
                  fill="url(#crownGrad)" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="50" cy="28" r="4" fill="#fbbf24"/>
            <circle cx="25" cy="43" r="4" fill="#fbbf24"/>
            <circle cx="75" cy="43" r="4" fill="#fbbf24"/>
            <rect x="20" y="75" width="60" height="15" rx="2" fill="url(#crownGrad)" stroke="#fbbf24" stroke-width="2"/>
          </svg>
        `;
        
        const faviconDataUrl = `data:image/svg+xml,${encodeURIComponent(svgFavicon)}`;
        
        const link = document.createElement('link');
        link.type = 'image/svg+xml';
        link.rel = 'icon';
        link.href = faviconDataUrl;
        document.getElementsByTagName('head')[0].appendChild(link);
      };
      
      img.src = logoImage;
    };
    
    setFavicon();
    
    // Check for reset password page in URL
    if (window.location.pathname === '/reset-password' || window.location.hash === '#reset-password') {
      setView('reset-password');
      return;
    }

    // Get current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user && view === 'dashboard') setView('home');
      
      if (_event === 'PASSWORD_RECOVERY') {
        setView('reset-password');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="bg-stone-950 min-h-screen text-white font-sans selection:bg-amber-500 selection:text-black relative">
      <Toaster position="top-center" theme="dark" />
      
      {/* Global Background Particles */}
      <Particles className="fixed inset-0 z-0 pointer-events-none opacity-60" />
      
      {/* Dashboard Return Navigation */}
      {view === 'dashboard' && (
        <div className="fixed top-6 right-6 z-50">
          <Button 
            onClick={() => setView('home')}
            variant="outline"
            className="bg-stone-900/80 backdrop-blur border-amber-500/50 text-amber-500 hover:bg-amber-950 hover:text-amber-400 font-bold tracking-wider"
          >
            <User className="w-4 h-4 mr-2" /> PUBLIC VIEW
          </Button>
        </div>
      )}

      <AuthModal 
        isOpen={authOpen} 
        onClose={() => setAuthOpen(false)} 
        onSuccess={(u) => {
          setUser(u);
          setView('dashboard');
        }}
      />
      
      {/* Main Content */}
      <div className="relative z-10">
        {view === 'reset-password' ? (
          <ResetPassword />
        ) : view === 'dashboard' ? (
          <Dashboard user={user} onLogout={() => setView('home')} />
        ) : (
          <>
            <Hero />
            <IntelFeed />
            <Features />
            <Stats />
            <Navbar 
              user={user} 
              onAuthClick={() => setAuthOpen(true)} 
              onDashboardClick={() => setView('dashboard')}
            />
            <Manifesto user={user} />
            <JoinMovement onJoin={() => setAuthOpen(true)} />
            <Tribute />
            <Footer />
          </>
        )}
      </div>
    </div>
  );
};


export default App;
EOF

# Update Hero.tsx
cat > ~/sovray/components/Hero.tsx << 'EOF'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
// Images stored in public folder
const bannerImage = "/banner.png";
const chessImage = "/chess.png";
import { Button } from './ui/button';
import { ChevronDown, Scale } from 'lucide-react';

const heroImages = [bannerImage, chessImage];

export const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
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
                                    className="absolute inset-0 w-full h-full object-cover z-10"
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ 
                                      opacity: index === currentImageIndex ? 1 : 0,
                                      scale: index === currentImageIndex ? 1 : 1.1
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
EOF

# Update Features.tsx
cat > ~/sovray/components/Features.tsx << 'EOF'
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { BookOpen, TrendingUp, Crown } from 'lucide-react';
// Champion image stored in public folder
const championImage = "/champion.png";

const features = [
  {
    title: "Hidden History",
    description: "Discover the forgotten chapters of our past that shape our present reality. We dig deep into the archives to bring you the truth they don't teach in schools.",
    image: "https://images.unsplash.com/photo-1556033368-8a5d814918f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwbGlicmFyeSUyMGhpc3RvcnklMjBib29rcyUyMGRhcmt8ZW58MXx8fHwxNzY1MTM4MTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: BookOpen,
    color: "from-amber-600 to-orange-800",
    link: "https://youtu.be/SI5U6Ewk5XE?si=SIPmQifinUhPifno"
  },
  {
    title: "Economic Truth",
    description: "Navigate the complex world of finance, Bitcoin, and global economics. Learn how to protect your wealth and understand the systems that govern money.",
    image: "https://images.unsplash.com/photo-1644810205147-dc105542b92a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXRjb2luJTIwZ29sZCUyMGNvaW5zJTIwZmluYW5jZSUyMGRhcmt8ZW58MXx8fHwxNzY1MTM4MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: TrendingUp,
    color: "from-yellow-500 to-amber-700",
    link: "https://youtu.be/tCc5CZ3st1o?si=_ZR84PSmov9EBWOk"
  },
  {
    title: "Champion Mindset",
    description: "Forge a mind of steel. Strategy, discipline, and resilience are the tools of the sovereign individual. Master yourself to master your world.",
    image: championImage,
    icon: Crown,
    color: "from-slate-600 to-slate-800",
    link: "https://youtu.be/tJgvYm0IWsw"
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-transparent text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-stone-700/20 via-stone-800/80 to-stone-900/95 pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-500 mb-4 drop-shadow-md">The Three Pillars</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              onClick={() => feature.link && window.open(feature.link, '_blank')}
            >
              <Card className={`bg-stone-800/80 backdrop-blur-sm border-stone-700 overflow-hidden h-full group relative ${feature.link ? 'cursor-pointer' : 'cursor-default'}`}>
                {/* Futuristic Border Glow */}
                <motion.div 
                  className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-amber-500/50 transition-colors duration-300 z-30"
                  whileHover={{ 
                    boxShadow: "0 0 20px rgba(234, 179, 8, 0.3)",
                    scale: 1.02
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Scanning line effect */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-1 bg-amber-400 z-40 opacity-0 group-hover:opacity-50 blur-sm"
                  initial={{ y: -10 }}
                  whileHover={{ 
                    y: 400,
                    opacity: [0, 1, 0],
                    transition: { duration: 1.5, repeat: Infinity, ease: "linear" }
                  }}
                />

                <div className="relative h-64 overflow-hidden bg-stone-900">
                  <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} ${feature.title === "Champion Mindset" ? "opacity-10" : "opacity-40 mix-blend-multiply"} z-10`} />
                  <motion.img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15, rotate: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                  <motion.div 
                    className="absolute top-4 right-4 z-20 bg-stone-900/80 p-3 rounded-full backdrop-blur-sm border border-white/10 shadow-lg"
                    whileHover={{ rotate: 360, backgroundColor: "rgba(251, 191, 36, 0.2)" }}
                    transition={{ duration: 0.5 }}
                  >
                    <feature.icon className="w-6 h-6 text-amber-400" />
                  </motion.div>
                </div>
                
                <CardContent className="p-8 relative z-20">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <h3 className="text-2xl font-bold text-white mb-4 font-serif group-hover:text-amber-400 transition-colors">{feature.title}</h3>
                  <p className="text-stone-300 leading-relaxed text-base group-hover:text-white transition-colors">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
EOF

# Update Navbar.tsx
cat > ~/sovray/components/Navbar.tsx << 'EOF'
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Shield, Radio, Coins, Menu, X, Lock, ShieldCheck, Crown } from 'lucide-react';
import { Button } from './ui/button';
// Logo image stored in public folder
const logoImage = "/logo.png";

interface NavbarProps {
  user: any;
  onAuthClick: () => void;
  onDashboardClick: () => void;
}

export const Navbar = ({ user, onAuthClick, onDashboardClick }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-stone-950/80 backdrop-blur-md border-b border-amber-900/20 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('hero')}>
            <motion.img 
              src={logoImage} 
              alt="Sovereign Standard Logo" 
              className="w-12 h-12 object-contain transition-all duration-300 group-hover:scale-110 group-hover:brightness-125 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"
              whileHover={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 0.5 }}
            />
            <span className={`font-serif font-bold text-xl tracking-wider transition-colors ${isScrolled ? 'text-amber-500' : 'text-stone-200'} group-hover:text-amber-400`}>
              THE SOVEREIGN STANDARD
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <button 
                onClick={() => scrollToSection('manifesto')} 
                className="text-stone-400 hover:text-amber-500 transition-colors text-sm uppercase tracking-widest flex items-center gap-2"
            >
                <Shield className="w-4 h-4" /> Ledger
            </button>
            <button 
                onClick={() => scrollToSection('intel')} 
                className="text-stone-400 hover:text-amber-500 transition-colors text-sm uppercase tracking-widest flex items-center gap-2"
            >
                <Radio className="w-4 h-4" /> Intel
            </button>
            <Button 
                onClick={() => scrollToSection('war-chest')}
                variant="outline"
                className="border-amber-600/50 text-amber-500 hover:bg-amber-600 hover:text-black font-bold uppercase tracking-wider transition-all"
            >
                <Coins className="w-4 h-4 mr-2" /> War Chest
            </Button>
            
            <div className="w-px h-8 bg-stone-800 mx-2" />

            {user ? (
              <Button 
                onClick={onDashboardClick}
                variant="ghost"
                className="text-stone-300 hover:text-white hover:bg-stone-800 font-bold tracking-wider"
              >
                <Crown className="w-4 h-4 mr-2 text-amber-500" /> THE PYRAMID
              </Button>
            ) : (
              <Button 
                onClick={onAuthClick}
                variant="ghost"
                className="text-stone-300 hover:text-white hover:bg-stone-800 font-bold tracking-wider"
              >
                <Lock className="w-4 h-4 mr-2" /> ENTER PYRAMID
              </Button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-stone-200">
                {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed inset-0 z-40 bg-stone-950 pt-24 px-4 md:hidden"
        >
            <div className="flex flex-col gap-6 text-center">
                <button 
                    onClick={() => scrollToSection('manifesto')} 
                    className="text-2xl font-serif text-stone-300 hover:text-amber-500 py-4 border-b border-stone-900"
                >
                    The Ledger
                </button>
                <button 
                    onClick={() => scrollToSection('intel')} 
                    className="text-2xl font-serif text-stone-300 hover:text-amber-500 py-4 border-b border-stone-900"
                >
                    Intel Access
                </button>
                <button 
                    onClick={() => scrollToSection('war-chest')} 
                    className="text-2xl font-serif text-amber-500 hover:text-amber-400 py-4 font-bold"
                >
                    The War Chest
                </button>
                <div className="py-4 border-t border-stone-800 mt-4">
                  {user ? (
                    <Button onClick={onDashboardClick} className="w-full bg-stone-800">
                      <Crown className="w-4 h-4 mr-2 text-amber-500" /> THE PYRAMID
                    </Button>
                  ) : (
                    <Button onClick={onAuthClick} className="w-full bg-stone-800">
                      <Lock className="w-4 h-4 mr-2" /> ENTER PYRAMID
                    </Button>
                  )}
                </div>
            </div>
        </motion.div>
      )}
    </>
  );
};
EOF

echo "✅ Source files updated!"

# Clean and rebuild
echo "🧹 Cleaning old build..."
cd ~/sovray
rm -rf dist

echo "📦 Building fresh..."
npm run build

echo "🚀 Deploying to web root..."
sudo rm -rf /var/www/sovray/*
sudo cp -r dist/* /var/www/sovray/

# Copy images to web root
echo "🖼️  Copying images..."
sudo cp public/*.png /var/www/sovray/

# Set correct permissions
echo "🔒 Setting permissions..."
sudo chown -R www-data:www-data /var/www/sovray
sudo chmod -R 755 /var/www/sovray

echo ""
echo "✅ DEPLOYMENT COMPLETE!"
echo ""
echo "🎯 Images are now at:"
echo "   https://sovray.com/logo.png"
echo "   https://sovray.com/banner.png"
echo "   https://sovray.com/chess.png"
echo "   https://sovray.com/champion.png"
echo ""
echo "🌐 Your site is live at: https://sovray.com"
echo ""
