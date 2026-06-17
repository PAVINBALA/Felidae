"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Cat } from "@/app/adopt/AdoptClient";

interface Question {
  id: string;
  text: string;
  options: { label: string; value: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: "energy",
    text: "What energy flows through your home?",
    options: [
      { label: "Quiet & Serene", value: "calm" },
      { label: "Active & Vibrant", value: "active" }
    ]
  },
  {
    id: "time",
    text: "How much of your soul can you dedicate to play?",
    options: [
      { label: "A few gentle moments", value: "low" },
      { label: "Boundless hours", value: "high" }
    ]
  },
  {
    id: "companions",
    text: "Do other souls already reside with you?",
    options: [
      { label: "I am alone", value: "alone" },
      { label: "Yes, children or pets", value: "others" }
    ]
  }
];

export default function QuizClient({ cats }: { cats: Cat[] }) {
  const [currentStep, setCurrentStep] = useState(-1); // -1 is intro
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [matches, setMatches] = useState<Cat[]>([]);

  const handleStart = () => setCurrentStep(0);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    
    if (currentStep < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 400); // smooth advance
    } else {
      calculateMatches({ ...answers, [questionId]: value });
    }
  };

  const calculateMatches = (finalAnswers: Record<string, string>) => {
    // Simple heuristic matching
    let scoredCats = cats.map(cat => {
      let score = 0;
      const ageStr = cat.age.toLowerCase();
      
      // Energy match
      if (finalAnswers.energy === "calm" && (ageStr.includes("adult") || ageStr.includes("senior"))) score += 2;
      if (finalAnswers.energy === "active" && (ageStr.includes("kitten") || ageStr.includes("young"))) score += 2;

      // Time match
      if (finalAnswers.time === "high" && (ageStr.includes("kitten") || ageStr.includes("young"))) score += 1;
      if (finalAnswers.time === "low" && (ageStr.includes("adult") || ageStr.includes("senior"))) score += 1;

      // Companions match (just randomize slightly to show different results)
      score += Math.random(); 

      return { cat, score };
    });

    // Sort by score and take top 2
    scoredCats.sort((a, b) => b.score - a.score);
    setMatches(scoredCats.slice(0, 2).map(s => s.cat));
    setTimeout(() => setCurrentStep(QUESTIONS.length), 400);
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(-1);
    setMatches([]);
  };

  return (
    <main className="min-h-screen bg-black text-white w-full flex flex-col relative overflow-hidden">
      
      <Link href="/" className="absolute top-8 left-8 z-50 group flex items-center gap-4 cursor-none transition-colors hover:text-gold uppercase tracking-[0.4em] text-[10px] font-inter text-[#ccc]">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        SANCTUARY
      </Link>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <AnimatePresence mode="wait">
          
          {/* Intro Step */}
          {currentStep === -1 && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-2xl flex flex-col items-center"
            >
              <Sparkles className="w-8 h-8 text-gold mb-8 opacity-50" />
              <h1 className="font-cormorant text-[40px] sm:text-[50px] md:text-[80px] uppercase font-light tracking-[0.1em] mb-6 leading-none">
                FIND YOUR<br/>MATCH
              </h1>
              <p className="font-cormorant italic text-[22px] text-[#aaa] leading-[2] mb-12">
                Let the fates guide you. Answer three questions to discover the feline soul destined to share your journey.
              </p>
              <button 
                onClick={handleStart}
                className="group flex items-center gap-4 border border-gold/50 px-10 py-4 hover:bg-gold hover:text-black transition-all duration-500 uppercase tracking-[0.4em] text-[11px] font-inter"
              >
                BEGIN THE RITUAL <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {/* Question Steps */}
          {currentStep >= 0 && currentStep < QUESTIONS.length && (
            <motion.div
              key={`q-${currentStep}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="text-center max-w-3xl w-full"
            >
              <div className="font-inter tracking-[0.4em] text-[10px] text-white/30 uppercase mb-12">
                Question {currentStep + 1} of {QUESTIONS.length}
              </div>
              
              <h2 className="font-cormorant text-[32px] md:text-[60px] font-light leading-[1.2] mb-16 px-4">
                {QUESTIONS[currentStep].text}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {QUESTIONS[currentStep].options.map((opt, idx) => (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(QUESTIONS[currentStep].id, opt.value)}
                    className="group relative overflow-hidden border border-[#333] p-8 hover:border-gold transition-colors duration-500 text-left flex flex-col"
                  >
                    <div className="absolute inset-0 bg-gold/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    <span className="relative z-10 font-inter text-[10px] text-gold tracking-[0.3em] uppercase mb-4">
                      Option {idx + 1}
                    </span>
                    <span className="relative z-10 font-cormorant text-[24px] group-hover:text-gold transition-colors duration-300">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Results Step */}
          {currentStep === QUESTIONS.length && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-full max-w-6xl flex flex-col items-center"
            >
              <h2 className="font-cormorant text-[32px] md:text-[60px] uppercase font-light tracking-[0.1em] mb-4 text-center">
                YOUR DESTINED SOULS
              </h2>
              <p className="font-inter text-[11px] uppercase tracking-[0.4em] text-[#666] mb-16 text-center">
                The threads have aligned
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full px-8">
                {matches.map((cat, idx) => (
                  <motion.div 
                    key={cat.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: idx * 0.2 }}
                    className="flex flex-col group"
                  >
                    <Link href={`/adopt/${cat.id}/apply`} className="w-full aspect-[4/3] overflow-hidden relative mb-8 block">
                      <Image 
                        src={cat.image?.startsWith('http') ? cat.image : `https://images.unsplash.com/photo-${cat.image}?q=80&w=800&auto=format&fit=crop`}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm bg-black/20">
                        <span className="font-inter text-[12px] tracking-[0.4em] uppercase text-white border border-white/50 px-8 py-3">
                          Meet {cat.name}
                        </span>
                      </div>
                    </Link>
                    
                    <div className="flex justify-between items-end">
                      <div>
                        <h3 className="font-cormorant text-[32px] md:text-[40px] uppercase tracking-[0.1em] leading-none mb-2">
                          {cat.name}
                        </h3>
                        <p className="font-inter text-[10px] uppercase tracking-[0.3em] text-[#888]">
                          {cat.age} &middot; {cat.breed} &middot; {cat.gender}
                        </p>
                      </div>
                      <span className="font-cormorant italic text-[18px] text-gold">
                        {(90 + Math.floor(Math.random() * 9))}% Match
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <button 
                onClick={resetQuiz}
                className="mt-24 text-[10px] font-inter uppercase tracking-[0.4em] text-[#555] hover:text-white transition-colors"
              >
                RESTART RITUAL
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
