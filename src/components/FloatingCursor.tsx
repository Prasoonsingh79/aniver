"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function FloatingCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleClick = (e: MouseEvent) => {
      const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
      setClicks((prev) => [...prev, newClick]);
      setTimeout(() => {
        setClicks((prev) => prev.filter((click) => click.id !== newClick.id));
      }, 1000);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      >
        <Heart className="w-full h-full text-softPink fill-softPink" />
      </motion.div>

      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            className="fixed top-0 left-0 pointer-events-none z-[99]"
            initial={{ opacity: 1, scale: 0.5, x: click.x, y: click.y }}
            animate={{ opacity: 0, scale: 2, y: click.y - 50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="relative">
              <Heart className="absolute -top-4 -left-4 w-8 h-8 text-softPink fill-softPink opacity-80" />
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-white rounded-full blur-[2px] animate-ping" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
