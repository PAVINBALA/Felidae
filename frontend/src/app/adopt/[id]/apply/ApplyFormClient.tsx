"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { submitAdoptionApplication } from "@backend/actions/adopt";
import { Cat } from "@/app/adopt/AdoptClient";

export default function ApplyFormClient({ cat, userId }: { cat: Cat, userId?: string }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formDataState, setFormDataState] = useState({
    first_name: "",
    last_name: "",
    email: "",
    experience: "",
    message: ""
  });

  const nextStep = () => {
    // Basic validation before moving next
    if (step === 1 && (!formDataState.first_name || !formDataState.last_name || !formDataState.email)) return;
    if (step === 2 && !formDataState.experience) return;
    setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormDataState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const submitData = new FormData();
    submitData.append("cat_id", cat.id);
    if (userId) submitData.append("user_id", userId);
    
    Object.entries(formDataState).forEach(([key, value]) => {
      submitData.append(key, value);
    });

    try {
      const response = await submitAdoptionApplication(submitData);
      if (response.success) {
        setSuccess(true);
      } else {
        setError(response.error || "An unexpected error occurred.");
      }
    } catch (err) {
      setError("Failed to submit the application. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <main className="min-h-screen bg-black text-white w-full flex flex-col items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-2xl flex flex-col items-center"
        >
          <div className="w-[1px] h-24 bg-gold mb-12 opacity-50" />
          <h1 className="font-cormorant text-[40px] md:text-[70px] uppercase font-light tracking-[0.1em] mb-6 text-white drop-shadow-lg px-4">
            YOUR REQUEST<br/>HAS BEEN HEARD
          </h1>
          <p className="font-cormorant italic text-[22px] text-[#aaa] leading-[2] mb-12">
            The shadows part. We will review your application for {cat.name} and reach out to you within the coming days. Patience is the first lesson of the feline soul.
          </p>
          <Link href="/profile" className="group flex items-center gap-4 cursor-none transition-colors hover:text-gold uppercase tracking-[0.4em] text-[11px] font-inter text-[#888]">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            TRACK APPLICATION
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white w-full relative">
      <div className="flex flex-col lg:flex-row w-full min-h-screen">
        
        {/* Left Side: Cat Image & Info */}
        <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-screen">
          <div className="absolute inset-0 z-0">
            <Image 
              src={cat.image?.startsWith('http') ? cat.image : `https://images.unsplash.com/photo-${cat.image}?q=80&w=1200&auto=format&fit=crop`}
              alt={cat.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-cover grayscale opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:bg-gradient-to-r lg:from-black/40 lg:via-black/20 lg:to-black" />
          </div>
          
          <div className="relative z-10 p-8 lg:p-16 h-full flex flex-col justify-end lg:justify-center">
            <Link href="/adopt" className="absolute top-8 left-8 group flex items-center gap-4 cursor-none transition-colors hover:text-gold uppercase tracking-[0.4em] text-[10px] font-inter text-[#ccc]">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              BACK
            </Link>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              <h2 className="font-cormorant text-[40px] sm:text-[60px] md:text-[90px] font-light uppercase tracking-[0.1em] text-white drop-shadow-xl leading-none mb-6">
                {cat.name}
              </h2>
              <p className="font-inter text-[11px] uppercase tracking-[0.5em] text-[#ccc] mb-4">
                {cat.age} &middot; {cat.breed} &middot; {cat.gender}
              </p>
              <div className="w-[80px] h-[1px] bg-gold opacity-50 mb-6" />
              <p className="font-cormorant italic text-[22px] text-[#aaa] max-w-md leading-[1.8]">
                &quot;{cat.quote}&quot;
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Form Wizard */}
        <div className="w-full lg:w-1/2 bg-[#050505] p-8 lg:p-24 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-12 right-12 font-inter tracking-[0.4em] text-[10px] text-white/30 uppercase">
            Step {step} / 3
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="w-full max-w-md mx-auto relative h-[600px] flex flex-col justify-center"
          >
            <h1 className="font-cormorant text-[32px] sm:text-[40px] uppercase font-light tracking-[0.1em] mb-12">
              ADOPTION INQUIRY
            </h1>

            {error && (
              <div className="mb-8 p-4 border border-red-900/50 bg-red-950/20 text-red-200 font-inter text-[11px] tracking-[0.1em]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex-1 relative">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div 
                    key="step1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-10 absolute inset-0"
                  >
                    <div className="grid grid-cols-1 gap-10">
                      <div className="flex flex-col relative group">
                        <input 
                          type="text" 
                          name="first_name" 
                          id="first_name" 
                          required 
                          value={formDataState.first_name}
                          onChange={handleInputChange}
                          className="bg-transparent border-b border-[#333] py-4 text-[16px] font-cormorant focus:outline-none focus:border-gold transition-colors peer"
                          placeholder=" "
                        />
                        <label htmlFor="first_name" className="absolute top-4 left-0 font-inter text-[10px] tracking-[0.3em] uppercase text-[#666] transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-[9px]">
                          FIRST NAME
                        </label>
                      </div>
                      
                      <div className="flex flex-col relative group">
                        <input 
                          type="text" 
                          name="last_name" 
                          id="last_name" 
                          required 
                          value={formDataState.last_name}
                          onChange={handleInputChange}
                          className="bg-transparent border-b border-[#333] py-4 text-[16px] font-cormorant focus:outline-none focus:border-gold transition-colors peer"
                          placeholder=" "
                        />
                        <label htmlFor="last_name" className="absolute top-4 left-0 font-inter text-[10px] tracking-[0.3em] uppercase text-[#666] transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-[9px]">
                          LAST NAME
                        </label>
                      </div>

                      <div className="flex flex-col relative group">
                        <input 
                          type="email" 
                          name="email" 
                          id="email" 
                          required 
                          value={formDataState.email}
                          onChange={handleInputChange}
                          className="bg-transparent border-b border-[#333] py-4 text-[16px] font-cormorant focus:outline-none focus:border-gold transition-colors peer"
                          placeholder=" "
                        />
                        <label htmlFor="email" className="absolute top-4 left-0 font-inter text-[10px] tracking-[0.3em] uppercase text-[#666] transition-all peer-focus:-top-4 peer-focus:text-[9px] peer-focus:text-gold peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-[9px]">
                          EMAIL ADDRESS
                        </label>
                      </div>
                    </div>

                    <div className="mt-auto pt-8 flex justify-end">
                      <button 
                        type="button"
                        onClick={nextStep}
                        disabled={!formDataState.first_name || !formDataState.last_name || !formDataState.email}
                        className="flex items-center gap-4 px-8 py-4 border border-gold/50 font-inter text-[10px] tracking-[0.4em] uppercase text-white hover:bg-gold hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                      >
                        NEXT STEP <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    key="step2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-10 absolute inset-0"
                  >
                    <div className="flex flex-col relative group">
                      <p className="font-cormorant text-[20px] text-[#ccc] mb-8">What is your experience with felines?</p>
                      
                      <div className="flex flex-col gap-4">
                        {[
                          { val: "none", label: "NO PRIOR EXPERIENCE" },
                          { val: "some", label: "HAVE OWNED A CAT BEFORE" },
                          { val: "expert", label: "EXPERIENCED OWNER / MULTI-CAT HOUSEHOLD" }
                        ].map(opt => (
                          <label 
                            key={opt.val} 
                            className={`p-6 border cursor-pointer transition-colors flex items-center gap-4 ${formDataState.experience === opt.val ? 'border-gold bg-gold/5' : 'border-white/10 hover:border-white/30'}`}
                          >
                            <input 
                              type="radio" 
                              name="experience" 
                              value={opt.val}
                              checked={formDataState.experience === opt.val}
                              onChange={handleInputChange}
                              className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formDataState.experience === opt.val ? 'border-gold' : 'border-white/30'}`}>
                              {formDataState.experience === opt.val && <div className="w-2 h-2 bg-gold rounded-full" />}
                            </div>
                            <span className="font-inter text-[11px] tracking-[0.2em] uppercase text-white/80">{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-8 flex justify-between">
                      <button 
                        type="button"
                        onClick={prevStep}
                        className="flex items-center gap-4 px-8 py-4 border border-white/20 font-inter text-[10px] tracking-[0.4em] uppercase text-white/50 hover:text-white transition-all duration-300"
                      >
                        BACK
                      </button>
                      <button 
                        type="button"
                        onClick={nextStep}
                        disabled={!formDataState.experience}
                        className="flex items-center gap-4 px-8 py-4 border border-gold/50 font-inter text-[10px] tracking-[0.4em] uppercase text-white hover:bg-gold hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                      >
                        FINAL STEP <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    key="step3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-10 absolute inset-0"
                  >
                    <div className="flex flex-col relative group">
                      <p className="font-cormorant text-[20px] text-[#ccc] mb-8">Tell us about your home and why you felt a connection with {cat.name}.</p>
                      <textarea 
                        name="message" 
                        id="message" 
                        required 
                        rows={6}
                        value={formDataState.message}
                        onChange={handleInputChange}
                        className="bg-transparent border-b border-[#333] py-4 text-[16px] font-cormorant focus:outline-none focus:border-gold transition-colors peer resize-none"
                        placeholder=" "
                      ></textarea>
                      <label htmlFor="message" className="absolute top-16 left-0 font-inter text-[10px] tracking-[0.3em] uppercase text-[#666] transition-all peer-focus:top-12 peer-focus:text-[9px] peer-focus:text-gold peer-not-placeholder-shown:top-12 peer-not-placeholder-shown:text-[9px]">
                        YOUR INTENTIONS
                      </label>
                    </div>

                    <div className="mt-auto pt-8 flex justify-between">
                      <button 
                        type="button"
                        onClick={prevStep}
                        className="flex items-center gap-4 px-8 py-4 border border-white/20 font-inter text-[10px] tracking-[0.4em] uppercase text-white/50 hover:text-white transition-all duration-300"
                      >
                        BACK
                      </button>
                      <button 
                        type="submit" 
                        disabled={isSubmitting || !formDataState.message}
                        className="px-8 py-4 bg-white font-inter text-[10px] tracking-[0.4em] uppercase text-black hover:bg-gold transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "SUBMITTING..." : "SUBMIT APPLICATION"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
