"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
export default function BreedDetailClient({ 
  breedData, 
  prevBreed, 
  nextBreed 
}: { 
  breedData: any; 
  prevBreed: any; 
  nextBreed: any; 
}) {
  const sections = breedData.sections;
  const rawHero = breedData.hero_image || breedData.hero || breedData.image || '';

  return (
    <main className="min-h-screen bg-black text-white w-full overflow-hidden">
      
      {/* Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Full screen animated image */}
        <motion.div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${rawHero.startsWith('/') ? rawHero : `https://images.unsplash.com/photo-${rawHero}?q=80&w=1920&auto=format&fit=crop`}')` }}
          initial={{ filter: "grayscale(100%)", scale: 1.1 }}
          animate={{ filter: "grayscale(0%)", scale: 1 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
        >
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
        </motion.div>

        {/* Massive watermark */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none select-none mix-blend-overlay">
          <span className="text-[#0d0d0d] font-cormorant font-bold uppercase whitespace-nowrap opacity-60" style={{ fontSize: "25vw" }}>
            {breedData.name}
          </span>
        </div>

        {/* Foreground Title */}
        <motion.h1 
          className="relative z-20 font-cormorant text-[60px] md:text-[80px] font-light uppercase tracking-[0.2em] text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1 }}
        >
          {breedData.name}
        </motion.h1>
      </section>

      {/* Content Blocks */}
      <section className="py-24 max-w-[1400px] mx-auto px-8 md:px-16 space-y-32">
        {sections.map((section: any, index: number) => {
          const isImageLeft = index % 2 === 0;
          const sectionImage = breedData.gallery_images[index % breedData.gallery_images.length];

          return (
            <div key={index} className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
              
              {/* Image Block */}
              <motion.div 
                className={`w-full md:w-1/2 overflow-hidden relative aspect-square md:aspect-[4/5] ${isImageLeft ? "order-1" : "order-1 md:order-2"}`}
                initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
                whileInView={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              >
                <Image 
                  src={sectionImage.startsWith('/') ? sectionImage : `https://images.unsplash.com/photo-${sectionImage}?q=80&w=800&auto=format&fit=crop`}
                  alt={`${breedData.name} ${section.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale"
                />
              </motion.div>

              {/* Text Block */}
              <motion.div 
                className={`w-full md:w-1/2 flex flex-col items-start ${isImageLeft ? "order-2" : "order-2 md:order-1"}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: 0.3 }}
              >
                <h3 className="font-inter text-[11px] text-gold uppercase tracking-[0.4em] mb-8">
                  {section.title}
                </h3>
                <p className="font-cormorant italic text-[20px] leading-[2.2] text-[#aaa] max-w-lg">
                  {section.content}
                </p>
              </motion.div>

            </div>
          );
        })}
      </section>

      {/* Bottom Navigation */}
      <section className="border-t border-[#1a1a1a] py-24 px-8 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <p className="font-inter text-[11px] text-gold tracking-[0.4em] uppercase mb-16">
            EXPLORE MORE BREEDS
          </p>

          <div className="flex w-full justify-between items-center text-white">
            <Link href={`/breeds/${prevBreed.slug}`} className="group flex items-center gap-6 cursor-none">
              <span className="p-4 border border-white/20 rounded-full group-hover:border-gold transition-colors duration-300">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              </span>
              <span className="font-cormorant text-[32px] md:text-[40px] uppercase font-light hidden md:block group-hover:text-gold transition-colors">
                {prevBreed.name}
              </span>
            </Link>

            <Link href={`/breeds/${nextBreed.slug}`} className="group flex items-center gap-6 cursor-none">
              <span className="font-cormorant text-[32px] md:text-[40px] uppercase font-light hidden md:block group-hover:text-gold transition-colors">
                {nextBreed.name}
              </span>
              <span className="p-4 border border-white/20 rounded-full group-hover:border-gold transition-colors duration-300">
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
