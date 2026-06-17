"use client";

import { motion, AnimatePresence } from "framer-motion";
import { updateApplicationStatus } from "@backend/actions/admin";
import { useTransition } from "react";
import { Check, X } from "lucide-react";

type Application = {
  id: string;
  cat_id: string;
  first_name: string;
  last_name: string;
  email: string;
  experience: string;
  message: string;
  status: string;
  created_at: string;
  cats: {
    name: string;
  };
};

export default function ApplicationsClient({ initialApplications }: { initialApplications: Application[] }) {
  const [isPending, startTransition] = useTransition();

  const handleStatusUpdate = (id: string, status: 'approved' | 'denied') => {
    startTransition(async () => {
      await updateApplicationStatus(id, status);
    });
  };

  return (
    <div className="w-full">
      <div className="mb-12">
        <h1 className="font-cormorant text-[40px] uppercase font-light tracking-[0.1em] text-white">
          Adoption Applications
        </h1>
        <div className="w-[40px] h-[1px] bg-gold opacity-50 mt-4" />
      </div>

      {initialApplications.length === 0 ? (
        <div className="p-12 border border-[#111] text-center font-inter text-[11px] uppercase tracking-[0.2em] text-[#666]">
          NO APPLICATIONS PENDING
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence>
            {initialApplications.map((app) => (
              <motion.div 
                key={app.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`p-6 border flex flex-col md:flex-row gap-6 justify-between transition-colors ${
                  app.status === 'pending' 
                    ? 'border-[#222] bg-[#0a0a0a]' 
                    : app.status === 'approved' 
                      ? 'border-green-900/30 bg-green-950/10'
                      : 'border-red-900/30 bg-red-950/10'
                }`}
              >
                {/* Info Section */}
                <div className="flex flex-col gap-4 flex-1">
                  <div className="flex items-center justify-between border-b border-[#222] pb-4">
                    <div>
                      <h2 className="font-cormorant text-[24px] uppercase text-gold">
                        {app.first_name} {app.last_name}
                      </h2>
                      <p className="font-inter text-[10px] tracking-[0.2em] text-[#888] uppercase mt-1">
                        {app.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-inter text-[10px] tracking-[0.2em] text-[#666] uppercase">
                        APPLYING FOR
                      </p>
                      <p className="font-cormorant text-[20px] uppercase text-white mt-1">
                        {app.cats?.name || 'Unknown Cat'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-4">
                      <span className="font-inter text-[10px] tracking-[0.2em] text-[#666] uppercase min-w-[100px]">EXPERIENCE</span>
                      <span className="font-inter text-[11px] text-[#ccc] uppercase">{app.experience}</span>
                    </div>
                    <div className="flex items-start gap-4">
                      <span className="font-inter text-[10px] tracking-[0.2em] text-[#666] uppercase min-w-[100px]">MESSAGE</span>
                      <p className="font-cormorant italic text-[16px] text-[#aaa] leading-relaxed">
                        "{app.message}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Section */}
                <div className="flex md:flex-col items-center justify-center gap-4 md:w-32 border-t md:border-t-0 md:border-l border-[#222] pt-4 md:pt-0 md:pl-6">
                  {app.status === 'pending' ? (
                    <>
                      <button 
                        onClick={() => handleStatusUpdate(app.id, 'approved')}
                        disabled={isPending}
                        className="flex-1 w-full flex items-center justify-center gap-2 p-3 border border-green-900/50 text-green-500 hover:bg-green-900/20 hover:border-green-500 transition-all text-[10px] font-inter tracking-[0.2em] disabled:opacity-50"
                      >
                        <Check size={14} /> APPROVE
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(app.id, 'denied')}
                        disabled={isPending}
                        className="flex-1 w-full flex items-center justify-center gap-2 p-3 border border-red-900/50 text-red-500 hover:bg-red-900/20 hover:border-red-500 transition-all text-[10px] font-inter tracking-[0.2em] disabled:opacity-50"
                      >
                        <X size={14} /> DENY
                      </button>
                    </>
                  ) : (
                    <div className={`font-inter text-[10px] tracking-[0.3em] uppercase ${app.status === 'approved' ? 'text-green-500' : 'text-red-500'}`}>
                      {app.status}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
