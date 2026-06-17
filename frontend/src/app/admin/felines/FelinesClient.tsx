"use client";

import { motion, AnimatePresence } from "framer-motion";
import { addCat, deleteCat } from "@backend/actions/admin";
import { useTransition, useRef, useState } from "react";
import Image from "next/image";
import { Trash2, Plus, X } from "lucide-react";

type Cat = {
  id: string;
  name: string;
  age: string;
  breed: string;
  gender: string;
  quote: string;
  image: string;
  created_at: string;
};

export default function FelinesClient({ initialCats }: { initialCats: Cat[] }) {
  const [isPending, startTransition] = useTransition();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to remove this feline?")) return;
    startTransition(async () => {
      await deleteCat(id);
    });
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const result = await addCat(formData);
      if (result.error) {
        setError(result.error);
      } else {
        setIsFormOpen(false);
        formRef.current?.reset();
      }
    });
  };

  return (
    <div className="w-full relative">
      <div className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="font-cormorant text-[40px] uppercase font-light tracking-[0.1em] text-white">
            Felines
          </h1>
          <div className="w-[40px] h-[1px] bg-gold opacity-50 mt-4" />
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#111] border border-[#222] text-[#888] font-inter text-[10px] uppercase tracking-[0.3em] hover:text-white hover:border-gold transition-all"
        >
          <Plus size={14} /> ADD NEW
        </button>
      </div>

      <AnimatePresence>
        {isFormOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-12 overflow-hidden"
          >
            <form ref={formRef} onSubmit={handleAdd} className="p-8 border border-[#222] bg-[#050505] flex flex-col gap-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-cormorant text-[24px] uppercase text-gold">Add Feline</h2>
                <button type="button" onClick={() => setIsFormOpen(false)} className="text-[#666] hover:text-white">
                  <X size={20} />
                </button>
              </div>

              {error && <div className="text-red-500 font-inter text-[11px] uppercase">{error}</div>}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Name</label>
                  <input required name="name" className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] uppercase outline-none focus:border-gold transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Age</label>
                  <input required name="age" className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] uppercase outline-none focus:border-gold transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Breed</label>
                  <input required name="breed" className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] uppercase outline-none focus:border-gold transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Gender (M/F)</label>
                  <input required name="gender" maxLength={1} className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] uppercase outline-none focus:border-gold transition-colors" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Image Source (URL or Unsplash ID)</label>
                  <input required name="image" className="bg-black border border-[#333] p-3 text-white font-inter text-[12px] outline-none focus:border-gold transition-colors" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="font-inter text-[10px] uppercase tracking-[0.2em] text-[#666]">Quote</label>
                  <textarea required name="quote" className="bg-black border border-[#333] p-3 text-white font-cormorant italic text-[16px] outline-none focus:border-gold transition-colors min-h-[100px]" />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button 
                  type="submit" 
                  disabled={isPending}
                  className="px-8 py-3 bg-white text-black font-inter text-[11px] uppercase tracking-[0.3em] hover:bg-gold transition-colors disabled:opacity-50"
                >
                  {isPending ? 'ADDING...' : 'ADD FELINE'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {initialCats.length === 0 ? (
        <div className="p-12 border border-[#111] text-center font-inter text-[11px] uppercase tracking-[0.2em] text-[#666]">
          NO FELINES LISTED
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {initialCats.map((cat) => (
              <motion.div 
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative border border-[#222] bg-[#050505] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/5] w-full relative overflow-hidden">
                  <Image 
                    src={cat.image.includes('http') || cat.image.startsWith('/') ? cat.image : `https://images.unsplash.com/photo-${cat.image}?q=80&w=600&auto=format&fit=crop`}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Delete Button */}
                  <button 
                    onClick={() => handleDelete(cat.id)}
                    disabled={isPending}
                    className="absolute top-4 right-4 p-3 bg-red-950/80 border border-red-900/50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-900 hover:text-white transition-all transform translate-y-[-10px] group-hover:translate-y-0 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="p-6 flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <h2 className="font-cormorant text-[24px] uppercase text-white tracking-[0.1em]">{cat.name}</h2>
                    <span className="font-inter text-[10px] text-gold tracking-[0.2em] uppercase">{cat.gender}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[#666] font-inter text-[10px] uppercase tracking-[0.2em]">
                    <span>{cat.breed}</span>
                    <span className="w-1 h-1 bg-[#333] rounded-full" />
                    <span>{cat.age}</span>
                  </div>
                  <p className="font-cormorant italic text-[16px] text-[#888] mt-4 line-clamp-2">
                    "{cat.quote}"
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
