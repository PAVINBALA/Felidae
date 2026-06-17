"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";

interface Story {
  id: string;
  cat_name: string;
  family_name: string;
  story: string;
  image: string;
  created_at: string;
}

export default function SuccessClient({ stories }: { stories: Story[] }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen bg-black text-white w-full">
      <Navbar />
      
      {/* Header */}
      <section className="pt-48 pb-24 px-8 md:px-16 flex flex-col items-center text-center">
        <motion.div 
          initial="hidden"
          animate="show"
          variants={containerVariants}
          className="max-w-3xl flex flex-col items-center"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-cormorant text-[40px] md:text-[90px] font-light uppercase tracking-[0.1em] mb-8 leading-[1.1]"
          >
            HAPPY<br/>TAILS
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="font-cormorant italic text-[22px] text-[#aaa] leading-[2]"
          >
            Read the beautiful stories of our sanctuary residents who have found their eternal companions.
          </motion.p>
          <motion.div variants={itemVariants} className="w-[80px] h-[1px] bg-gold mt-12 opacity-50" />
        </motion.div>
      </section>

      {/* Stories Grid */}
      <section className="pb-32 px-8 md:px-16 max-w-screen-xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24"
        >
          {stories.length === 0 && (
            <div className="col-span-1 md:col-span-2 text-center">
              <p className="font-cormorant italic text-[20px] text-[#555]">No stories have been written yet. The book is open.</p>
            </div>
          )}

          {stories.map((story, index) => (
            <motion.article 
              key={story.id}
              variants={itemVariants}
              className={`flex flex-col group ${index % 2 !== 0 ? "md:mt-32" : ""}`}
            >
              <div className="w-full aspect-square relative overflow-hidden mb-12">
                <Image 
                  src={story.image?.startsWith('http') ? story.image : `https://images.unsplash.com/photo-${story.image}?q=80&w=800&auto=format&fit=crop`}
                  alt={story.cat_name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col">
                <h2 className="font-cormorant text-[32px] md:text-[40px] uppercase font-light tracking-[0.1em] mb-2 group-hover:text-gold transition-colors duration-500">
                  {story.cat_name}
                </h2>
                <p className="font-inter text-[10px] uppercase tracking-[0.3em] text-[#888] mb-8">
                  Adopted by {story.family_name}
                </p>
                <div className="relative">
                  <span className="absolute -top-4 -left-6 font-cormorant text-[60px] text-white/10 select-none">"</span>
                  <p className="font-cormorant italic text-[20px] text-[#ccc] leading-[2] relative z-10">
                    {story.story}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

    </main>
  );
}
