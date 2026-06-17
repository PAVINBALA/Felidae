"use client";

import { useState } from "react";
import { login } from "@backend/actions/auth";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginClient() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await login(formData);

    // If it reaches here, there was an error (successful login redirects)
    if (result?.error) {
      setError(result.error);
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 relative">
      <Link href="/" className="absolute top-8 left-8 group flex items-center gap-4 cursor-none transition-colors hover:text-gold uppercase tracking-[0.4em] text-[10px] font-inter text-[#ccc]">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        RETURN TO SANCTUARY
      </Link>

      <motion.div 
        className="w-full max-w-md bg-[#050505] border border-[#1a1a1a] p-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="flex flex-col items-center mb-12">
          <span className="font-cormorant font-bold text-[#111] text-[60px] leading-none select-none">
            AUTH
          </span>
          <h1 className="font-cormorant text-[32px] uppercase font-light tracking-[0.1em] text-white -mt-8">
            ADMINISTRATOR
          </h1>
          <div className="w-[40px] h-[1px] bg-gold opacity-50 mt-4" />
        </div>

        {error && (
          <div className="mb-8 p-4 border border-red-900/50 bg-red-950/20 text-red-200 font-inter text-[11px] tracking-[0.1em] text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div className="flex flex-col relative group">
            <input 
              type="email" 
              name="email" 
              id="email" 
              required 
              className="bg-transparent border-b border-[#333] py-4 text-[16px] font-cormorant focus:outline-none focus:border-gold transition-colors peer"
              placeholder=" "
            />
            <label htmlFor="email" className="absolute top-4 left-0 font-inter text-[10px] tracking-[0.3em] uppercase text-[#666] transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[9px]">
              EMAIL ADDRESS
            </label>
          </div>

          <div className="flex flex-col relative group">
            <input 
              type="password" 
              name="password" 
              id="password" 
              required 
              className="bg-transparent border-b border-[#333] py-4 text-[16px] font-cormorant focus:outline-none focus:border-gold transition-colors peer"
              placeholder=" "
            />
            <label htmlFor="password" className="absolute top-4 left-0 font-inter text-[10px] tracking-[0.3em] uppercase text-[#666] transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[9px]">
              PASSWORD
            </label>
          </div>

          <div className="mt-8">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full px-12 py-4 border border-gold/50 font-inter text-[11px] tracking-[0.4em] uppercase text-white hover:bg-gold hover:text-black hover:border-gold transition-all duration-500 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-white disabled:hover:border-gold/50 disabled:cursor-not-allowed"
            >
              {isLoading ? "AUTHENTICATING..." : "ENTER"}
            </button>
          </div>
        </form>
      </motion.div>
    </main>
  );
}
