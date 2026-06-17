"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { HeartHandshake } from "lucide-react";

const DONATION_TIERS = [
  { amount: 25, label: "Provides meals for a week" },
  { amount: 50, label: "Covers a wellness exam" },
  { amount: 150, label: "Sponsors a spay/neuter surgery" },
];

export default function DonateClient() {
  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const amountToDonate = selectedTier || parseFloat(customAmount);
    
    if (!amountToDonate || amountToDonate <= 0) return;

    setIsProcessing(true);
    
    // Simulate network request / payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-black text-white w-full relative">
      <Navbar />
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image 
          src="https://images.unsplash.com/photo-1513360371669-4eb3bc0185f1?q=80&w=1200&auto=format&fit=crop" 
          alt="Sleeping cat"
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      <div className="relative z-10 pt-48 pb-24 px-8 md:px-16 max-w-4xl mx-auto flex flex-col items-center">
        
        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="w-full flex flex-col items-center"
            >
              <HeartHandshake className="w-12 h-12 text-gold mb-8 opacity-70" strokeWidth={1} />
              <h1 className="font-cormorant text-[50px] md:text-[70px] font-light uppercase tracking-[0.1em] text-center mb-6 leading-[1.1]">
                SUSTAIN THE<br/>SANCTUARY
              </h1>
              <p className="font-cormorant italic text-[22px] text-[#aaa] text-center max-w-2xl leading-[2] mb-16">
                Your generosity provides shelter, healing, and warmth to those who have known only the cold. Every contribution weaves another thread of hope.
              </p>

              <form onSubmit={handleDonate} className="w-full max-w-xl flex flex-col items-center">
                
                {/* Tiers */}
                <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {DONATION_TIERS.map((tier) => (
                    <button
                      type="button"
                      key={tier.amount}
                      onClick={() => {
                        setSelectedTier(tier.amount);
                        setCustomAmount("");
                      }}
                      className={`relative group flex flex-col items-center justify-center p-8 border transition-all duration-500 overflow-hidden ${
                        selectedTier === tier.amount 
                          ? "border-gold bg-gold/5" 
                          : "border-white/10 hover:border-white/30 bg-transparent"
                      }`}
                    >
                      {/* Hover effect background */}
                      <div className="absolute inset-0 bg-gold/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                      
                      <span className={`relative z-10 font-cormorant text-[40px] mb-2 transition-colors duration-300 ${
                        selectedTier === tier.amount ? "text-gold" : "text-white"
                      }`}>
                        ${tier.amount}
                      </span>
                      <span className="relative z-10 font-inter text-[9px] uppercase tracking-[0.2em] text-[#888] text-center px-2 leading-[1.5]">
                        {tier.label}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="w-full mb-16">
                  <p className="font-inter text-[10px] uppercase tracking-[0.3em] text-[#666] mb-6 text-center">
                    Or enter a custom amount
                  </p>
                  <div className="relative flex items-center justify-center group max-w-xs mx-auto">
                    <span className="absolute left-0 font-cormorant text-[30px] text-[#555] group-focus-within:text-gold transition-colors">$</span>
                    <input 
                      type="number" 
                      min="1"
                      step="1"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedTier(null);
                      }}
                      placeholder="0.00"
                      className="bg-transparent border-b border-[#333] py-4 pl-8 w-full text-[30px] text-center font-cormorant focus:outline-none focus:border-gold transition-colors placeholder:text-[#333]"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={(!selectedTier && !customAmount) || isProcessing}
                  className="px-16 py-5 bg-white font-inter text-[11px] tracking-[0.4em] uppercase text-black hover:bg-gold transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {isProcessing ? "PROCESSING..." : "CONFIRM CONTRIBUTION"}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-center flex flex-col items-center"
            >
              <div className="w-[1px] h-32 bg-gold mb-12 opacity-50" />
              <h2 className="font-cormorant text-[50px] md:text-[80px] font-light uppercase tracking-[0.1em] mb-6 leading-none text-gold">
                GRATITUDE
              </h2>
              <p className="font-cormorant italic text-[24px] text-[#ccc] max-w-xl leading-[1.8] mb-12">
                Your compassion echoes through the sanctuary. Because of you, a soul rests easier tonight.
              </p>
              <button 
                onClick={() => setSuccess(false)}
                className="font-inter text-[10px] uppercase tracking-[0.4em] text-[#888] hover:text-white transition-colors"
              >
                RETURN
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}
