"use client";

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="w-full bg-black/40 backdrop-blur-2xl py-32 md:py-48 flex flex-col items-center justify-center relative z-20 border-t border-white/10 font-space-mono">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-white tracking-[0.2em] mb-16 uppercase font-light">
          What Will You Do Today?
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
          <Link 
            href="/adopt"
            className="w-full md:w-auto px-8 py-4 border border-white/30 text-white text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500 ease-in-out"
          >
            Adopt a Cat
          </Link>
          <Link 
            href="/breeds"
            className="w-full md:w-auto px-8 py-4 border border-white/30 text-white text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500 ease-in-out"
          >
            Explore Breeds
          </Link>
          <Link 
            href="/care"
            className="w-full md:w-auto px-8 py-4 border border-white/30 text-white text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-500 ease-in-out"
          >
            Cat Care Guide
          </Link>
        </div>
      </div>
    </section>
  );
}
