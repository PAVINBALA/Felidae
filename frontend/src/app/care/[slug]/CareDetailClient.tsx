"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Article } from "../CareClient";

export default function CareDetailClient({ article, moreArticles }: { article: Article, moreArticles: Article[] }) {
  return (
    <main className="min-h-screen bg-black text-white w-full overflow-hidden">
      
      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center">
        <motion.div 
          className="absolute inset-0 z-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          <Image 
            src="https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=1920&auto=format&fit=crop" 
            alt={article.title} 
            fill
            priority
            sizes="100vw"
            className="object-cover grayscale opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        </motion.div>

        <motion.div 
          className="relative z-10 flex flex-col items-center text-center px-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <h1 className="font-cormorant text-[50px] md:text-[80px] font-light uppercase tracking-[0.1em] max-w-4xl leading-[1.1] text-white drop-shadow-xl">
            {article.title}
          </h1>

          <div className="mt-8 flex flex-col items-center gap-6">
            <span className="font-inter text-[11px] text-gold tracking-[0.4em] uppercase">
              {article.category}
            </span>
            <span className="font-inter text-[11px] text-[#888] tracking-[0.2em] uppercase">
              By FELIDAE &middot; Est. 2024
            </span>
            <div className="w-[60px] h-[1px] bg-gold opacity-50 mt-4" />
          </div>
        </motion.div>
      </section>

      {/* Article Body */}
      <section className="py-24 px-8 w-full">
        <div className="max-w-[720px] mx-auto flex flex-col gap-12 font-cormorant text-[22px] leading-[2.4] text-[#ccc]">
          
          <p>
            It is a common misunderstanding that cats are solitary hunters by nature, devoid of the complex social structures found in pack animals. Yet, to observe the silent exchange between a feline and its chosen companion is to witness a profound dialogue.
          </p>

          <p>
            The language of the cat is not woven from words, but from stillness. It is the deliberate blink from across a darkened room, the subtle twitch of an ear directed backward, the quiet closing of distance without ever demanding attention.
          </p>

          {/* Pull Quote */}
          <blockquote className="my-12 pl-8 border-l-2 border-gold font-cormorant italic text-[32px] md:text-[40px] leading-[1.4] text-[#888]">
            &quot;{article.teaser}&quot;
          </blockquote>

          <p>
            Grooming rituals form the foundation of their affection. When a cat chooses to share this intimate act, it is extending a branch of vulnerability. It asks nothing but presence.
          </p>

          {/* Inline Image */}
          <figure className="my-16 w-full relative">
            <Image 
              src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=800&auto=format&fit=crop" 
              alt="Cat resting in shadow"
              width={800}
              height={533}
              className="w-full h-auto grayscale object-cover"
            />
            <figcaption className="mt-4 font-inter text-[11px] uppercase tracking-[0.2em] text-[#555] text-center">
              The architecture of comfort implies shadows and elevation.
            </figcaption>
          </figure>

          <p>
            Understanding these micro-expressions shifts our perspective from ownership to stewardship. We do not own the cat; we simply share the quiet moments they permit us to occupy.
          </p>

        </div>
      </section>

      {/* More Articles */}
      <section className="pt-16 pb-32 px-8 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <p className="font-inter text-[11px] text-gold tracking-[0.4em] uppercase mb-16">
            MORE FROM THE CODEX
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full cursor-none">
            {moreArticles.map((item, idx) => (
              <Link key={idx} href={`/care/${item.slug}`} className="group flex flex-col gap-6 cursor-none">
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <Image src={`https://images.unsplash.com/photo-${idx % 2 === 0 ? '1513245543132-31f507417b26' : '1514888286974-6c03e2ca1dba'}?q=80&w=800&auto=format&fit=crop`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover grayscale transition-transform duration-700 group-hover:scale-105" alt={item.title} />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-inter text-[10px] text-gold tracking-[0.4em] uppercase">{item.category}</span>
                  <h3 className="font-cormorant text-[32px] uppercase font-light text-white group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
