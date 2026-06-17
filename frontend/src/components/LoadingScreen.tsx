"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ progress, isReady }: { progress: number; isReady: boolean }) {
  return (
    <AnimatePresence>
      {!isReady && (
        <motion.div
          className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <motion.div
            className="text-white font-cormorant text-3xl sm:text-5xl tracking-[0.2em] sm:tracking-[0.4em] font-light"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            FELIDAE
          </motion.div>
          
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10">
            <motion.div
              className="h-full bg-amber"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
