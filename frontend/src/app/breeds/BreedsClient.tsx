"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export interface Breed {
  id: string;
  number_id: string;
  name: string;
  traits: string;
  slug: string;
  image: string;
  hero_image: string;
  gallery_images: string[];
  sections: any;
  relative: boolean;
}

export default function BreedsClient({ breeds }: { breeds: Breed[] }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen bg-black text-white w-full overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center pt-24">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
          <span className="text-[#111] font-cormorant font-bold" style={{ fontSize: "25vw", lineHeight: 0.8 }}>
            BREEDS
          </span>
        </div>

        <motion.div 
          className="z-10 text-center flex flex-col items-center"
          initial="hidden"
          animate="show"
          variants={containerVariants}
        >
          <motion.h1 
            variants={itemVariants}
            className="font-cormorant font-light text-[60px] md:text-[90px] leading-[1.1] tracking-[0.2em] uppercase"
          >
            THE FAMILY<br />
            OF FELIDAE
          </motion.h1>
          <motion.div variants={itemVariants} className="w-[120px] h-[1px] bg-gold mt-12 opacity-50" />
        </motion.div>

        <motion.div 
          className="absolute bottom-12 z-10 flex flex-col items-center gap-4 text-xs font-inter tracking-[0.4em] uppercase text-[#888]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span>Scroll</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
            <ArrowDown className="w-4 h-4 text-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* Index Listing */}
      <section className="py-24 max-w-7xl mx-auto px-8 md:px-16 w-full">
        <div className="flex flex-col border-t border-[#1a1a1a]">
          {breeds.map((breed, index) => (
            <Link href={`/breeds/${breed.slug}`} key={index}>
              <motion.div 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={itemVariants}
                className="group flex flex-col md:flex-row items-start md:items-center justify-between py-12 md:py-16 border-b border-[#1a1a1a] cursor-none relative transition-colors duration-500 hover:bg-[#050505]"
              >
                <div className="flex items-center gap-12 w-full md:w-auto">
                  {/* Number */}
                  <span className="font-inter text-[11px] text-[#333] tracking-[0.5em] hidden md:block">
                    {breed.id}
                  </span>
                  
                  {/* Name section with sliding underline */}
                  <div className="relative overflow-hidden inline-block pb-2">
                    <h2 className="font-cormorant text-[40px] md:text-[48px] font-light tracking-[0.1em] transition-colors duration-400 group-hover:text-gold uppercase">
                      {breed.name}
                    </h2>
                    <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gold -translate-x-full transition-transform duration-700 ease-out group-hover:translate-x-0" />
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto gap-8 mt-8 md:mt-0">
                  {/* Traits */}
                  <div className="font-inter text-[10px] md:text-[11px] text-[#888] tracking-[0.4em] uppercase text-right md:text-left hidden lg:block w-[300px]">
                    {breed.traits}
                  </div>

                  {/* Thumbnail */}
                  <div className="relative w-[80px] h-[80px] md:w-[120px] md:h-[120px] overflow-hidden -mr-4 md:mr-0 ml-auto md:ml-0">
                    <Image 
                      src={breed.image.startsWith('/') ? breed.image : `https://images.unsplash.com/photo-${breed.image}?q=80&w=300&auto=format&fit=crop`} 
                      alt={breed.name}
                      fill
                      sizes="120px"
                      className="object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
                    />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
