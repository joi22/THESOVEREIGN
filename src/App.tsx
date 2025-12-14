import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Features } from './components/Features';
import { Stats } from './components/Stats';
import { JoinMovement } from './components/JoinMovement';
import { Tribute } from './components/sovereign/Tribute';
import { Footer } from './components/Footer';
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
// Black king chess piece - regal and sovereign
const logoImage = "/logo.jpg";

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
            <Navbar user={user} onAuthClick={() => setAuthOpen(true)} onDashboardClick={() => setView('dashboard')} />
            <Hero />
            <IntelFeed />
            <Features />
            <Stats />
            {/* Remove Navbar from public homepage - it should only be in Dashboard */}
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