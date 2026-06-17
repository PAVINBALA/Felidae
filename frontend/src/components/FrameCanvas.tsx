"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";

interface FrameCanvasProps {
  onLoadProgress: (progress: number) => void;
  onReady: () => void;
}

export default function FrameCanvas({ onLoadProgress, onReady }: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll(); // Returns 0 to 1 based on page scroll
  const currentFrameIndex = useRef(0);

  useEffect(() => {
    const totalFrames = 240;
    const loadedFrames: HTMLImageElement[] = [];
    let loadedCount = 0;

    const loadImages = async () => {
      // Create empty array of size totalFrames
      for (let i = 0; i < totalFrames; i++) {
        loadedFrames.push(new Image());
      }

      // Helper to load a single frame
      const fetchFrame = (index: number) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          const frameNumber = (index + 1).toString().padStart(3, "0");
          img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
          
          img.onload = () => {
            loadedFrames[index] = img;
            loadedCount++;
            onLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
            
            // Check readiness (either first 10 frames or 90% depending on rules, user said: "Wait for 10 frames for canvas, 90% for loader unmount")
            // We'll trust the loader unmount logic driven by the parent component checking progress
            if (loadedCount >= totalFrames * 0.9) {
              onReady();
            }
            resolve();
          };
          img.onerror = () => {
            // Handle missing frames silently to avoid breaking the sequence completely
            resolve(); 
          };
        });
      };

      // Load batch 1 (frames 1-40) immediately
      const batch1 = [];
      for (let i = 0; i < Math.min(40, totalFrames); i++) {
        batch1.push(fetchFrame(i));
      }
      await Promise.all(batch1);

      // We have base frames, set them so they can be drawn
      setFrames(loadedFrames);

      // Load batch 2 in the background (41-240)
      for (let i = 40; i < totalFrames; i++) {
        fetchFrame(i); // We intentionally don't await this so it happens in background
      }
    };

    loadImages();
  }, []);

  // Frame rendering logic
  useEffect(() => {
    if (frames.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to cover window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameIndex.current);
    };

    const drawFrame = (index: number) => {
      if (!ctx || !canvas) return;
      const img = frames[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      // Calculate object-fit: cover logic
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // initial draw

    // Suscribe to GSAP/Framer scroll changes
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Map 0 -> 1 to 0 -> 239
      const targetIndex = Math.min(239, Math.max(0, Math.floor(latest * 240)));
      if (targetIndex !== currentFrameIndex.current) {
        currentFrameIndex.current = targetIndex;
        requestAnimationFrame(() => drawFrame(currentFrameIndex.current));
      }
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
    };
  }, [frames, scrollYProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}
