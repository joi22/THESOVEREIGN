import React, { useState, useEffect } from 'react';
import { supabase } from '../../utils/supabase/client';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { motion } from 'motion/react';
import { LegalModal } from './LegalDocuments';
import { Checkbox } from '../ui/checkbox';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: any) => void;
}

export const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Legal state
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const handleGoogleAuth = async () => {
    // Google auth acts as both login and signup, so we must enforce terms acceptance
    if (!agreedToTerms) {
        toast.error("You must accept the Covenant (Terms and Privacy) to proceed with Google authentication.");
        return;
    }
    
    setLoading(true);
    try {
        // Use Supabase's built-in Google OAuth
        // Note: This will redirect through the Supabase domain before returning to your app
        // To configure: https://supabase.com/docs/guides/auth/social-login/auth-google
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: `${window.location.origin}`,
          }
        });
        
        if (error) throw error;
        
    } catch (error: any) {
        console.error('Google OAuth error:', error);
        toast.error(error.message || 'Google authentication failed. Please try again.');
        setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/#reset-password`,
      });

      if (error) throw error;

      toast.success("Password reset link sent! Check your email for instructions.");
      setIsForgotPassword(false);
      setEmail('');
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLogin && !agreedToTerms) {
        toast.error("You must agree to the Terms and Privacy Policy.");
        return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("Welcome back, Sovereign.");
        onSuccess(data.user);
        onClose();
      } else {
        // Use server-side signup to auto-confirm email
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-4240c378/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        
        if (data.error) throw new Error(data.error);

        // Auto login after signup
        const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (loginError) throw loginError;

        toast.success("Registration successful. Welcome to the Resistance.");
        onSuccess(loginData.user);
        onClose();
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-stone-950 border-stone-800 text-stone-100 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-amber-500 text-center">
            {isForgotPassword ? "Recover Access" : (isLogin ? "Access the Archives" : "Join the Resistance")}
          </DialogTitle>
          <DialogDescription className="text-stone-400 text-center">
            {isForgotPassword 
              ? "Enter your email to receive password reset instructions." 
              : (isLogin 
                ? "Enter your credentials to access restricted sovereign data." 
                : "Begin your journey to sovereignty. Create your secure identity.")}
          </DialogDescription>
        </DialogHeader>

        {isForgotPassword ? (
          <form onSubmit={handlePasswordReset} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email</Label>
              <Input 
                id="reset-email" 
                type="email" 
                placeholder="name@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-stone-900/50 border-stone-800 focus:border-amber-500/50"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-amber-600 hover:bg-amber-700 text-stone-950 font-bold"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>

            <div className="text-center text-sm text-stone-500 mt-4">
              Remember your password?{' '}
              <button 
                type="button"
                onClick={() => {
                  setIsForgotPassword(false);
                  setEmail('');
                }}
                className="text-amber-500 hover:underline"
              >
                Back to Login
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAuth} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-stone-900/50 border-stone-800 focus:border-amber-500/50"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {isLogin && (
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(true)}
                    className="text-xs text-amber-500 hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-stone-900/50 border-stone-800 focus:border-amber-500/50"
                required
              />
            </div>

            <div className="flex items-start space-x-2 pt-2">
              <Checkbox 
                id="terms" 
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                className="mt-1 border-stone-600 data-[state=checked]:bg-amber-600 data-[state=checked]:text-stone-950"
              />
              <div className="grid gap-1.5 leading-none">
                <label
                  htmlFor="terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-stone-400"
                >
                  I agree to the <button type="button" onClick={() => setActiveLegalModal('terms')} className="text-amber-500 hover:underline">Terms of Sovereign Service</button> and <button type="button" onClick={() => setActiveLegalModal('privacy')} className="text-amber-500 hover:underline">Privacy Protocol</button>.
                </label>
                <p className="text-[0.8rem] text-stone-500">
                  You must accept the covenant to proceed.
                </p>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-amber-600 hover:bg-amber-700 text-stone-950 font-bold"
              disabled={loading || (!isLogin && !agreedToTerms)}
            >
              {loading ? "Processing..." : (isLogin ? "Access Vault" : "Initialize Protocol")}
            </Button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-stone-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-stone-950 px-2 text-stone-500">Or continue with</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full border-stone-800 bg-stone-900/50 hover:bg-stone-900 text-stone-300 hover:text-white"
              onClick={handleGoogleAuth}
              disabled={loading || !agreedToTerms}
            >
              <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
              </svg>
              Google
            </Button>
            
            <p className="text-xs text-center text-stone-500 mt-2">
              Secure authentication powered by Supabase
            </p>

            <div className="text-center text-sm text-stone-500 mt-4">
              {isLogin ? "Need access? " : "Already verified? "}
              <button 
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-amber-500 hover:underline"
              >
                {isLogin ? "Join now" : "Login"}
              </button>
            </div>
          </form>
        )}
      </DialogContent>

      {activeLegalModal && (
        <LegalModal 
            isOpen={!!activeLegalModal} 
            onClose={() => setActiveLegalModal(null)} 
            type={activeLegalModal} 
        />
      )}
    </Dialog>
  );
};