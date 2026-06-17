"use client";

import { useEffect, useState } from "react";

export default function ParticleField() {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; top: number; size: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const particleCount = 120;
    const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1, // 1px to 3px
      delay: Math.random() * 5,
      duration: Math.random() * 7 + 8, // 8s to 15s
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute bg-amber rounded-full opacity-60"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `driftUp ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes driftUp {
          0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-10vh) translateX(${Math.random() > 0.5 ? '20px' : '-20px'});
            opacity: 0;
          }
        }
      `}} />
    </div>
  );
}
