"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function StarrySky() {
  const [stars, setStars] = useState<{ id: number; top: number; left: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate stars only in night mode context if needed, but we'll show it based on dark theme via CSS
    const generatedStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 hidden dark:block overflow-hidden">
      {/* Moon */}
      <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-yellow-100/80 shadow-[0_0_50px_rgba(255,255,200,0.5)] blur-[2px]" />
      <div className="absolute top-8 right-14 w-20 h-20 rounded-full bg-deepBlack" /> {/* Creates Crescent effect */}

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
