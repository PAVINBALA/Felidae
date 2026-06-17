"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import dynamic from "next/dynamic";
import TextReveal from "@/components/TextReveal";

const FrameCanvas = dynamic(() => import("@/components/FrameCanvas"), { ssr: false });
const ParticleField = dynamic(() => import("@/components/ParticleField"), { ssr: false });
import Navbar from "@/components/Navbar";
import CTASection from "@/components/CTASection";

export default function Home() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const { scrollYProgress } = useScroll();

  // Section 3 parallax / opacity
  const antiGravityOpacity = useTransform(scrollYProgress, [0.3, 0.35, 0.5, 0.55], [0, 1, 1, 0]);
  
  // Section 5 overlay opacity
  const closingOpacity = useTransform(scrollYProgress, [0.8, 0.85, 1], [0, 1, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <main className="relative w-full h-[800vh] bg-transparent text-white font-space-mono">
        <LoadingScreen progress={loadProgress} isReady={isReady} />
      
      <FrameCanvas 
        onLoadProgress={(p) => setLoadProgress(p)} 
        onReady={() => setIsReady(true)} 
      />

      {/* Hero Section (0vh - 100vh) */}
      <section className="h-[100vh] w-full flex flex-col items-center justify-center relative">
        <motion.h1 
          className="font-cormorant text-5xl sm:text-7xl md:text-[10rem] font-[100] tracking-[0.2em] md:tracking-[0.4em] text-transparent text-center px-4"
          style={{ WebkitTextStroke: "1px white" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          FELIDAE
        </motion.h1>
        
        <motion.div 
          className="h-[1px] bg-white mt-8 mb-6"
          initial={{ width: "0px" }}
          animate={{ width: "120px" }}
          transition={{ duration: 2, delay: 1 }}
        />

        <motion.p 
          className="text-[10px] md:text-[13px] tracking-[0.1em] md:tracking-widest uppercase text-white/70 text-center max-w-[85%] md:max-w-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          A quiet soul drifting through the endless void, seeking the warmth of a sliver of sunlight and a gentle hand.
        </motion.p>

        <motion.div
          className="absolute bottom-12 w-6 h-6 border-r border-b border-white rotate-45"
          animate={{ opacity: [0.1, 1, 0.1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </section>

      {/* Emergence Section (100vh - 250vh) */}
      <section className="h-[150vh] w-full relative group">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center">
          <div className="backdrop-blur-[20px] bg-black/45 border border-white/10 p-6 sm:p-12 md:p-24 rounded-sm flex flex-col items-center w-[90%] md:w-auto">
            <TextReveal 
              text="PRESENCE" 
              type="clip" 
              className="font-cormorant text-5xl sm:text-7xl md:text-8xl text-white mb-8 md:mb-12 uppercase text-center" 
            />
            <div className="space-y-4 md:space-y-6 text-center text-xs md:text-base tracking-[0.1em] md:tracking-[0.2em] font-light">
              <TextReveal text="There are those who observe —" delay={0.3} />
              <TextReveal text="And then there is the cat." delay={0.6} />
              <TextReveal text="It does not enter a room. It claims it." delay={0.9} />
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Gravity Detail (250vh - 450vh) */}
      <section className="h-[200vh] w-full relative">
        <motion.div 
          className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
          style={{ opacity: antiGravityOpacity }}
        >
          <ParticleField />
          <svg className="absolute w-[600px] h-[600px] opacity-30 animate-[spin_200s_linear_infinite]" viewBox="0 0 600 600">
            <circle cx="300" cy="300" r="290" fill="none" stroke="#D4A017" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="300" cy="300" r="280" fill="none" stroke="#D4A017" strokeWidth="1" opacity="0.5" />
          </svg>
          <div className="z-10 flex flex-col items-center text-center mix-blend-difference px-4 w-full">
            <TextReveal 
              text="ETERNAL GRACE" 
              type="clip" 
              className="font-cormorant text-4xl sm:text-6xl md:text-8xl font-bold tracking-[0.1em]" 
            />
            <TextReveal 
              text="GENTLE PURRS" 
              type="clip" 
              delay={0.2}
              className="font-cormorant text-4xl sm:text-6xl md:text-8xl font-bold tracking-[0.1em] mt-2" 
            />
          </div>
        </motion.div>
      </section>

      {/* Deconstruction Section (450vh - 650vh) */}
      <section className="h-[200vh] w-full relative flex items-center justify-center overflow-hidden">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center">
          
          {/* Marquee Background */}
          <div className="absolute top-1/2 -translate-y-1/2 w-[200vw] text-3xl md:text-[60px] whitespace-nowrap opacity-10 uppercase tracking-[0.5em] md:tracking-[1em] text-white pointer-events-none">
            <motion.div 
              className="flex"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 40, repeat: Infinity }}
            >
              <span className="px-4">✦ FELIDAE ✦ SOFT PAWS ✦ ENDLESS LOVE ✦ A FOREVER COMPANION ✦</span>
              <span className="px-4">✦ FELIDAE ✦ SOFT PAWS ✦ ENDLESS LOVE ✦ A FOREVER COMPANION ✦</span>
            </motion.div>
          </div>

          {/* Floating Fragments */}
          {["SILENCE", "SHADOW", "PREDATOR", "STILLNESS", "VOID"].map((word, i) => (
            <motion.div
              key={word}
              className="absolute text-[10px] font-cormorant italic text-white/25 pointer-events-none"
              style={{
                top: `${20 + i * 15}%`,
                left: `${15 + (i % 3) * 30}%`,
              }}
              animate={{
                rotate: [0, 360],
                y: [0, -20, 0],
              }}
              transition={{
                rotate: { duration: 60 + i * 10, repeat: Infinity, ease: "linear" },
                y: { duration: 5 + i * 2, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              {word}
            </motion.div>
          ))}

          {/* Poem Block */}
          <div className="z-10 font-cormorant italic text-base md:text-lg leading-[2.4] text-center max-w-[90%] md:max-w-lg px-6 md:px-8 py-8 md:py-12 backdrop-blur-md bg-black/20 border border-white/5 mx-auto">
            <TextReveal text="To float without anchor," type="blur" delay={0.1} />
            <TextReveal text="to watch without eyes," type="blur" delay={0.4} />
            <TextReveal text="amber rings in the void," type="blur" delay={0.7} />
            <TextReveal text="master of the suspended breath." type="blur" delay={1.0} />
          </div>
        </div>
      </section>

      {/* Closing Reveal (650vh - 800vh) */}
      <section className="h-[150vh] w-full relative">
        <motion.div 
          className="sticky bottom-0 h-screen w-full flex flex-col items-center justify-center bg-black/70 pointer-events-auto backdrop-blur-sm"
          style={{ opacity: closingOpacity }}
        >
          <div className="w-[80px] h-[80px] border border-amber rounded-full flex items-center justify-center mb-12 relative">
            <svg 
              className="w-8 h-8 text-white opacity-80" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-2.07 9.5c-.88-.88-2.31-.88-3.19 0l-.74.74-.74-.74c-.88-.88-2.31-.88-3.19 0-.88.88-.88 2.31 0 3.19l3.93 3.93 3.93-3.93c.88-.88.88-2.31 0-3.19z"/>
            </svg>
          </div>
          
          <h2 className="text-[11px] tracking-[0.5em] uppercase mb-8">
            FELIDAE
          </h2>
          
          <motion.p 
            className="text-[13px] text-white/50 mb-16 font-cormorant italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ amount: 0.8 }}
            transition={{ duration: 2, delay: 1.5 }}
          >
            The gravity was never real.
          </motion.p>
          
          <button 
            onClick={scrollToTop}
            className="px-8 py-3 border border-white/20 bg-transparent text-[13px] hover:bg-white hover:text-black transition-colors duration-500 uppercase tracking-widest z-50 pointer-events-auto"
          >
            Begin Again
          </button>
        </motion.div>
      </section>
      
      </main>
      <CTASection />
    </>
  );
}
