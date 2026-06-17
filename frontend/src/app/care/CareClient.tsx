"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export interface Article {
  id: string;
  number_id: string;
  title: string;
  category: string;
  teaser: string;
  slug: string;
  content: string;
}

export default function CareClient({ articles }: { articles: Article[] }) {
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
          <span className="text-[#111] font-cormorant font-bold" style={{ fontSize: "28vw", lineHeight: 0.8 }}>
            CODEX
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
            THE ART<br />
            OF CARING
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

      {/* Articles Index */}
      <section className="py-24 max-w-[1400px] mx-auto px-8 md:px-16 w-full">
        <div className="flex flex-col border-t border-[#1a1a1a]">
          {articles.map((article, index) => (
            <Link href={`/care/${article.slug}`} key={index}>
              <motion.div 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={itemVariants}
                className="group relative flex flex-col justify-center py-16 md:py-24 border-b border-[#1a1a1a] cursor-none overflow-hidden transition-colors duration-700 hover:bg-[#0a0a0a]"
              >
                
                {/* Background Number */}
                <div className="absolute left-0 text-[#111] font-cormorant font-bold transition-colors duration-700 group-hover:text-[#222]" style={{ fontSize: "15vw", lineHeight: 0.8 }}>
                  {article.number_id}
                </div>

                {/* Foreground Content */}
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between w-full pl-[5vw]">
                  <div className="flex flex-col gap-4">
                    <span className="font-inter text-[10px] text-gold tracking-[0.4em] uppercase">
                      {article.category}
                    </span>
                    <h2 className="font-cormorant text-[40px] md:text-[52px] font-light leading-none tracking-[0.05em] uppercase text-white drop-shadow-lg">
                      {article.title}
                    </h2>
                    <p className="font-cormorant italic text-[18px] text-[#666] mt-2">
                      {article.teaser}
                    </p>
                  </div>

                  {/* Read Link */}
                  <div className="mt-8 md:mt-0 font-inter text-[11px] text-[#888] tracking-[0.5em] uppercase transition-colors duration-300 group-hover:text-gold shrink-0">
                     READ THE GUIDE &rarr;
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
