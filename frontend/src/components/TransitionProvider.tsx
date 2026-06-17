"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function TransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Initial Load effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div key={pathname} className="min-h-screen">
          {/* Page Curtain Wipe (Triggers on route change) */}
          {!isInitialLoad && (
            <motion.div
              className="fixed inset-0 z-[8000] bg-black bg-black pointer-events-none"
              initial={{ height: "100vh" }}
              animate={{ height: "0vh", top: ["0vh", "0vh", "100vh"] }} // Slides down
              exit={{ height: "100vh", top: "0vh" }} // Wipes in
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          )}

          {children}
        </motion.div>
      </AnimatePresence>

      {/* Initial load split-screen animation */}
      <AnimatePresence>
        {isInitialLoad && (
          <motion.div
            className="fixed inset-0 z-[10000] flex flex-col pointer-events-none"
            exit={{ opacity: 0, transition: { duration: 0.1, delay: 0.8 } }}
          >
            {/* Top Half */}
            <motion.div
              className="absolute top-0 left-0 w-full bg-black flex items-end justify-center overflow-hidden"
              style={{ height: "50vh" }}
              exit={{ y: "-100%", transition: { duration: 0.8, ease: "easeInOut" } }}
            >
              <motion.div 
                className="transform translate-y-1/2 text-white font-cormorant text-5xl tracking-[0.4em] font-light uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                FELIDAE
              </motion.div>
            </motion.div>

            {/* Bottom Half */}
            <motion.div
              className="absolute bottom-0 left-0 w-full bg-black flex items-start justify-center overflow-hidden"
              style={{ height: "50vh" }}
              exit={{ y: "100%", transition: { duration: 0.8, ease: "easeInOut" } }}
            >
              <motion.div 
                className="transform -translate-y-1/2 text-white font-cormorant text-5xl tracking-[0.4em] font-light uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                FELIDAE
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
