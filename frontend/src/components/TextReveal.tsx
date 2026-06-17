"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  text: string;
  type?: "clip" | "blur";
  delay?: number;
  className?: string;
}

export default function TextReveal({ text, type = "clip", delay = 0, className = "" }: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  if (type === "blur") {
    return (
      <motion.div
        ref={ref}
        initial={{ filter: "blur(8px)", opacity: 0 }}
        animate={isInView ? { filter: "blur(0px)", opacity: 1 } : { filter: "blur(8px)", opacity: 0 }}
        transition={{ duration: 1.2, delay, ease: "easeOut" }}
        className={className}
      >
        {text}
      </motion.div>
    );
  }

  // Clip path reveal
  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
      animate={isInView ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" } : { clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
      transition={{ duration: 0.8, delay, ease: "easeInOut" }}
      className={className}
    >
      {text}
    </motion.div>
  );
}
