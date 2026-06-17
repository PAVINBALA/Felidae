"use client";

import { motion } from "framer-motion";
import { updateAdminPassword } from "@backend/actions/admin";
import { useTransition, useRef, useState } from "react";
import { ShieldAlert, CheckCircle2 } from "lucide-react";

export default function SettingsClient({ email }: { email: string }) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error', message: string }>({ type: 'idle', message: '' });
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await updateAdminPassword(formData);
      if (result.error) {
        setStatus({ type: 'error', message: result.error });
      } else {
        setStatus({ type: 'success', message: 'Password updated successfully. Please use your new password next time you log in.' });
        formRef.current?.reset();
      }
    });
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="mb-12">
        <h1 className="font-cormorant text-[40px] uppercase font-light tracking-[0.1em] text-white">
          Settings
        </h1>
        <div className="w-[40px] h-[1px] bg-gold opacity-50 mt-4" />
      </div>

      <div className="border border-[#222] bg-[#050505] p-8">
        <div className="flex items-center gap-4 border-b border-[#222] pb-6 mb-6">
          <div className="w-12 h-12 bg-[#111] rounded-full flex items-center justify-center border border-[#333]">
            <ShieldAlert size={20} className="text-gold" />
          </div>
          <div>
            <h2 className="font-cormorant text-[24px] uppercase text-white">Security</h2>
            <p className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">
              Logged in as <span className="text-[#888]">{email}</span>
            </p>
          </div>
        </div>

        {status.type !== 'idle' && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 mb-6 border flex items-start gap-3 font-inter text-[11px] uppercase tracking-[0.1em] leading-relaxed ${
              status.type === 'success' 
                ? 'bg-green-950/20 border-green-900/50 text-green-500' 
                : 'bg-red-950/20 border-red-900/50 text-red-500'
            }`}
          >
            {status.type === 'success' && <CheckCircle2 size={16} className="mt-0.5 shrink-0" />}
            {status.message}
          </motion.div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">New Password</label>
            <input 
              required 
              type="password"
              name="new_password" 
              minLength={6}
              className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] outline-none focus:border-gold transition-colors" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Confirm New Password</label>
            <input 
              required 
              type="password"
              name="confirm_password" 
              minLength={6}
              className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] outline-none focus:border-gold transition-colors" 
            />
          </div>

          <div className="pt-4 border-t border-[#222]">
            <button 
              type="submit" 
              disabled={isPending}
              className="px-8 py-3 bg-white text-black font-inter text-[11px] uppercase tracking-[0.3em] hover:bg-gold transition-colors disabled:opacity-50"
            >
              {isPending ? 'UPDATING...' : 'UPDATE PASSWORD'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
