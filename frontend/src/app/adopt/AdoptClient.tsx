"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, Heart, SlidersHorizontal } from "lucide-react";
import { createClient } from "@backend/supabase/client";

export interface Cat {
  id: string;
  name: string;
  age: string;
  breed: string;
  gender: string;
  quote: string;
  image: string;
}

export default function AdoptClient({ cats }: { cats: Cat[] }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = createClient();

  // Filters state
  const [filterAge, setFilterAge] = useState<string>("all");
  const [filterGender, setFilterGender] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    async function loadUserAndFavorites() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        const { data: favs } = await supabase
          .from("favorites")
          .select("cat_id")
          .eq("user_id", user.id);
        if (favs) {
          setFavorites(favs.map((f: { cat_id: string }) => f.cat_id));
        }
      }
    }
    loadUserAndFavorites();
  }, []);

  const toggleFavorite = async (catId: string) => {
    if (!userId) {
      alert("Please log in to save your favorite felines.");
      return;
    }

    const isFavorited = favorites.includes(catId);

    if (isFavorited) {
      // Remove favorite
      setFavorites(prev => prev.filter(id => id !== catId));
      await supabase
        .from("favorites")
        .delete()
        .eq("user_id", userId)
        .eq("cat_id", catId);
    } else {
      // Add favorite
      setFavorites(prev => [...prev, catId]);
      await supabase
        .from("favorites")
        .insert({ user_id: userId, cat_id: catId });
    }
  };

  const filteredCats = useMemo(() => {
    return cats.filter(cat => {
      const matchAge = filterAge === "all" || cat.age.toLowerCase().includes(filterAge.toLowerCase());
      const matchGender = filterGender === "all" || cat.gender.toLowerCase() === filterGender.toLowerCase();
      return matchAge && matchGender;
    });
  }, [cats, filterAge, filterGender]);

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
        {/* Background Text */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
          <span className="text-[#111] font-cormorant font-bold" style={{ fontSize: "30vw", lineHeight: 0.8 }}>
            ADOPT
          </span>
        </div>

        {/* Foreground Content */}
        <motion.div 
          className="z-10 text-center flex flex-col items-center"
          initial="hidden"
          animate="show"
          variants={containerVariants}
        >
          <motion.h1 
            variants={itemVariants}
            className="font-cormorant font-light text-[40px] md:text-[90px] leading-[1.1] tracking-[0.2em] uppercase px-4"
          >
            FIND YOUR SOUL<br />
            IN ANOTHER&apos;S EYES
          </motion.h1>

          <motion.div variants={itemVariants} className="w-[120px] h-[1px] bg-gold mt-12 opacity-50" />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 z-10 flex flex-col items-center gap-4 text-xs font-inter tracking-[0.4em] uppercase text-[#888]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* Filters Section */}
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto relative z-20 pt-16">
        <div className="flex flex-col items-center">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-3 text-xs font-inter tracking-[0.3em] uppercase text-[#ccc] hover:text-white transition-colors pb-2 border-b border-white/20 hover:border-white"
          >
            <SlidersHorizontal size={14} /> 
            {showFilters ? "HIDE FILTERS" : "FILTER SOULS"}
          </button>

          <motion.div 
            initial={false}
            animate={{ height: showFilters ? "auto" : 0, opacity: showFilters ? 1 : 0 }}
            className="overflow-hidden flex flex-col md:flex-row gap-8 md:gap-16 mt-8"
          >
            <div className="flex flex-col gap-4">
              <span className="font-inter text-[9px] uppercase tracking-[0.4em] text-[#666]">Age</span>
              <div className="flex gap-4">
                {["all", "kitten", "adult", "senior"].map(age => (
                  <button 
                    key={age}
                    onClick={() => setFilterAge(age)}
                    className={`font-inter text-[11px] uppercase tracking-[0.2em] px-4 py-2 border transition-colors ${filterAge === age ? "border-gold text-gold" : "border-white/10 text-[#888] hover:border-white/30"}`}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <span className="font-inter text-[9px] uppercase tracking-[0.4em] text-[#666]">Gender</span>
              <div className="flex gap-4">
                {["all", "male", "female"].map(gender => (
                  <button 
                    key={gender}
                    onClick={() => setFilterGender(gender)}
                    className={`font-inter text-[11px] uppercase tracking-[0.2em] px-4 py-2 border transition-colors ${filterGender === gender ? "border-gold text-gold" : "border-white/10 text-[#888] hover:border-white/30"}`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid Listings */}
      <section className="py-24 px-8 md:px-16 max-w-screen-2xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-x-24 gap-y-32">
          {filteredCats.length === 0 && (
            <div className="col-span-1 md:col-span-2 text-center py-24">
              <p className="font-cormorant italic text-[24px] text-[#888]">No souls matched your criteria.</p>
            </div>
          )}
          
          {filteredCats.map((cat, index) => (
            <motion.div 
              key={cat.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={itemVariants}
              className={`group flex flex-col relative w-full ${index % 2 !== 0 ? "md:mt-48" : ""}`}
            >
              {/* Image Spread */}
              <div className="w-[85%] md:w-[70%] aspect-[3/4] relative overflow-hidden self-end md:self-start">
                <Image 
                  src={cat.image?.startsWith('http') ? cat.image : `https://images.unsplash.com/photo-${cat.image}?q=80&w=800&auto=format&fit=crop`}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 85vw, 70vw"
                  priority={index < 4}
                  className="object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0 group-hover:scale-[1.03]"
                />
                
                {/* Favorite Button */}
                <button 
                  onClick={() => toggleFavorite(cat.id)}
                  className="absolute top-4 right-4 z-20 p-3 bg-black/30 backdrop-blur-md rounded-full border border-white/20 hover:bg-black/50 transition-colors"
                >
                  <Heart 
                    size={20} 
                    className={`transition-colors duration-300 ${favorites.includes(cat.id) ? "fill-gold text-gold" : "text-white group-hover:text-gold"}`}
                  />
                </button>

                {/* Cat Name Over Image */}
                <h2 className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-12 font-cormorant text-[40px] sm:text-[60px] md:text-[80px] font-light tracking-[0.2em] uppercase z-10 drop-shadow-2xl">
                  {cat.name}
                </h2>
              </div>

              {/* Data & Poetry */}
              <div className="mt-16 ml-0 md:ml-12 pr-8 max-w-sm flex flex-col items-start gap-4">
                <p className="font-inter text-[11px] uppercase tracking-[0.5em] text-[#555]">
                  {cat.age} &middot; {cat.breed} &middot; {cat.gender}
                </p>
                <p className="font-cormorant italic text-[20px] text-[#ccc] leading-[2]">
                  &quot;{cat.quote}&quot;
                </p>

                {/* Custom Button Link */}
                <Link href={`/adopt/${cat.id}/apply`} className="mt-6 relative inline-block font-inter text-[11px] uppercase tracking-[0.5em] text-white overflow-hidden pb-1 group/btn">
                  <span className="inline-block transition-transform duration-500 ease-out group-hover/btn:translate-x-2">
                    ADOPT &rarr;
                  </span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold -translate-x-full transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
                </Link>
              </div>

              {/* Divider lines between pairs, applied conditionally for layout */}
              <div className="absolute -bottom-16 left-0 w-[150%] h-[1px] bg-gold opacity-30 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
