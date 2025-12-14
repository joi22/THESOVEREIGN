import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Shield, Radio, Coins, Menu, X, Lock, ShieldCheck, Crown } from 'lucide-react';
import { Button } from './ui/button';
import logoImage from "figma:asset/6559e7c59a1f22e1d408c8064b2f30252176d549.png";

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