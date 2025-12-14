import React from 'react';
import { Youtube, Twitter, Instagram, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-stone-950/80 backdrop-blur-md border-t border-white/10 py-12 text-stone-400 relative z-10">
      <div className="container px-4 mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white mb-2 font-serif">THE SOVEREIGN STANDARD</h3>
          <p className="text-sm">Empowering free minds since 2024.</p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-amber-500 transition-colors"><Youtube className="w-6 h-6" /></a>
          <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="w-6 h-6" /></a>
          <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="w-6 h-6" /></a>
          <a href="#" className="hover:text-amber-500 transition-colors"><Globe className="w-6 h-6" /></a>
        </div>

        <div className="text-sm text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} The Sovereign Standard.</p>
          <p>All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
