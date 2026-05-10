"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function FallingPetals() {
  const [petals, setPetals] = useState<{ id: number; left: number; animationDuration: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate petals only on client to avoid hydration mismatch
    const generatedPetals = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: Math.random() * 10 + 10, // 10-20s
      delay: Math.random() * 5,
    }));
    setPetals(generatedPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute top-[-5%] w-4 h-4 bg-softPink rounded-tl-full rounded-br-full opacity-60 shadow-[0_0_10px_#ff4d8d]"
          style={{ left: `${petal.left}%` }}
          animate={{
            y: ["0vh", "105vh"],
            x: ["0vw", `${Math.random() * 20 - 10}vw`],
            rotate: [0, 360],
          }}
          transition={{
            duration: petal.animationDuration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
