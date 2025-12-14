import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Check, Copy, Bitcoin, CreditCard, Wallet } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export const Tribute = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'fiat' | 'crypto'>('fiat');

  const copyToClipboard = (text: string, type: string) => {
    if (!navigator?.clipboard) {
      fallbackCopy(text, type);
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
        toast.success(`${type} address copied to clipboard.`);
    }).catch(() => {
        // Silently handle error and try fallback
        fallbackCopy(text, type);
    });
  };

  const fallbackCopy = (text: string, type: string) => {
    try {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        
        // Ensure it's not visible but part of DOM
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        
        textArea.focus();
        textArea.select();
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (successful) {
            toast.success(`${type} address copied to clipboard.`);
        } else {
             toast.error(`Could not copy. Please manually copy the ${type} address.`); 
        }
    } catch (err) {
        toast.error(`Could not copy. Please manually copy the ${type} address.`);
    }
  };

  // ---------------------------------------------------------
  // CONFIGURATION: PASTE YOUR STRIPE LINKS HERE
  // ---------------------------------------------------------
  const TRIBUTE_TIERS: Record<number, string> = {
    5:   "https://buy.stripe.com/bJefZh4xYa7S1Et1Dt5kk00", // Paste $5 link here
    10:  "https://buy.stripe.com/4gM8wP2pQ7ZK3MBdmb5kk01", // Paste $10 link here
    25:  "https://buy.stripe.com/4gM6oH1lM0xicj72Hx5kk02", // Paste $25 link here
    100: "https://buy.stripe.com/6oU00j8Oe5RC4QFgyn5kk03", // Paste $100 link here
  };
  // ---------------------------------------------------------

  const amounts = [5, 10, 25, 100];
  const [loading, setLoading] = useState(false);

  const handleFiatPayment = () => {
    if (!selectedAmount) return;
    
    const link = TRIBUTE_TIERS[selectedAmount];

    if (!link) {
        toast.error("Payment link not configured for this amount yet.");
        return;
    }

    setLoading(true);
    
    // Open Stripe in new tab
    window.open(link, '_blank');
    
    // Reset loading state after a brief delay
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <section id="war-chest" className="py-24 bg-stone-950 relative border-t border-stone-900">
      {/* War Chest Header */}
      <div className="container mx-auto px-4 max-w-4xl mb-16 text-center">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl shadow-amber-900/10"
        >
            <div className="absolute inset-0 bg-black/60 z-10" />
            <img 
                src="https://images.unsplash.com/photo-1641359255145-9af4ff37a4f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbnRpcXVlJTIwdHJlYXN1cmUlMjBjaGVzdCUyMHdvb2RlbiUyMGdvbGQlMjBkYXJrJTIwbW9vZHl8ZW58MXx8fHwxNzY1MTU1NzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Sovereign War Chest" 
                className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-amber-500 drop-shadow-md mb-4 tracking-tight">
                    The Sovereign War Chest
                </h2>
                <p className="text-stone-300 text-lg md:text-xl max-w-2xl font-serif italic text-shadow-sm">
                    "He who controls the gold, writes the history. We write our own."
                </p>
            </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Pitch */}
          <div>
            <h3 className="text-2xl font-serif text-amber-100 mb-4">Fortify the Realm</h3>
            <p className="text-stone-400 mb-6 text-lg leading-relaxed">
              Freedom is not free. This platform is independent, self-funded, and beholden to no corporate sponsors.
            </p>
            <p className="text-stone-400 mb-8 text-lg leading-relaxed">
              Your tribute ensures the servers remain online and the ledger remains immutable.
            </p>
            <div className="flex gap-4">
              <div className="p-4 bg-stone-900 rounded-lg border border-stone-800">
                <div className="text-2xl font-bold text-white mb-1">100%</div>
                <div className="text-xs text-stone-500 uppercase tracking-wider">Independent</div>
              </div>
              <div className="p-4 bg-stone-900 rounded-lg border border-stone-800">
                <div className="text-2xl font-bold text-white mb-1">0%</div>
                <div className="text-xs text-stone-500 uppercase tracking-wider">Ads / Tracking</div>
              </div>
            </div>
          </div>

          {/* Right: Payment Interface */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-stone-900/50 border border-stone-800 rounded-2xl p-6 md:p-8 relative overflow-hidden"
          >
            {/* Tabs */}
            <div className="flex gap-2 mb-8 bg-stone-950 p-1 rounded-lg border border-stone-800">
                <button 
                    onClick={() => setPaymentMethod('fiat')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-bold transition-all ${paymentMethod === 'fiat' ? 'bg-stone-800 text-white shadow-sm' : 'text-stone-500 hover:text-stone-300'}`}
                >
                    <CreditCard className="w-4 h-4" /> Card
                </button>
                <button 
                    onClick={() => setPaymentMethod('crypto')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-bold transition-all ${paymentMethod === 'crypto' ? 'bg-amber-900/20 text-amber-500 shadow-sm' : 'text-stone-500 hover:text-stone-300'}`}
                >
                    <Bitcoin className="w-4 h-4" /> Crypto
                </button>
            </div>

            {paymentMethod === 'fiat' ? (
                <div className="space-y-6">
                    <div className="grid grid-cols-4 gap-2">
                        {amounts.map((amount) => (
                            <button
                                key={amount}
                                onClick={() => setSelectedAmount(amount)}
                                className={`py-3 rounded-lg border transition-all font-mono text-lg ${
                                    selectedAmount === amount 
                                    ? 'bg-amber-600 border-amber-500 text-stone-950 font-bold' 
                                    : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-600'
                                }`}
                            >
                                ${amount}
                            </button>
                        ))}
                    </div>
                    <Button 
                        onClick={handleFiatPayment}
                        disabled={loading || !selectedAmount}
                        className="w-full h-12 text-lg font-bold bg-white text-black hover:bg-stone-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Processing..." : `Process Tribute $${selectedAmount || '...'}`}
                    </Button>
                    <p className="text-xs text-center text-stone-600">Secure 256-bit encrypted transaction.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs uppercase text-stone-500 font-bold tracking-wider">Bitcoin (BTC)</label>
                        <div className="flex gap-2">
                            {/* Display truncated address to keep UI clean, but keep full value for copy */}
                            <code 
                                className="flex-1 bg-stone-950 border border-stone-800 rounded px-3 py-3 text-xs text-stone-400 font-mono truncate cursor-help"
                                title="3B8hqvuBcJXktWoCGdDYJhfrEJ9Biof2bx"
                            >
                                3B8hqvu...9Biof2bx
                            </code>
                            <Button variant="outline" size="icon" onClick={() => copyToClipboard('3B8hqvuBcJXktWoCGdDYJhfrEJ9Biof2bx', 'BTC')}>
                                <Copy className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase text-stone-500 font-bold tracking-wider">USDC (Base)</label>
                        <div className="flex gap-2">
                            {/* Display truncated address to keep UI clean, but keep full value for copy */}
                            <code 
                                className="flex-1 bg-stone-950 border border-stone-800 rounded px-3 py-3 text-xs text-stone-400 font-mono truncate cursor-help"
                                title="0xA4B28041b72C751Bfe8797B253a06461e42E504C"
                            >
                                0xA4B2...E504C
                            </code>
                            <Button variant="outline" size="icon" onClick={() => copyToClipboard('0xA4B28041b72C751Bfe8797B253a06461e42E504C', 'USDC')}>
                                <Copy className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                    <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-lg flex items-start gap-3 mt-4">
                        <Wallet className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-200/80 leading-relaxed">
                            Crypto tributes are the ultimate form of sovereign support. They are uncensorable and peer-to-peer.
                        </p>
                    </div>
                </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
