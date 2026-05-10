"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function FinalSurprise() {
  const [saidYes, setSaidYes] = useState(false);

  const handleYes = () => {
    setSaidYes(true);
    
    // Fireworks effect
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d8d', '#f7b7a3', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d8d', '#f7b7a3', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative py-24">
      <div className="container px-4 text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {!saidYes ? (
            <div className="glass dark:glass-dark p-12 md:p-20 rounded-3xl max-w-3xl mx-auto border border-softPink/30 shadow-[0_0_50px_rgba(255,77,141,0.2)]">
              <h2 className="text-4xl md:text-6xl font-playfair mb-8 dark:text-white text-gray-900">
                Will You Continue <span className="text-softPink italic block mt-2 font-greatVibes text-6xl md:text-8xl">Forever</span> With Me?
              </h2>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleYes}
                className="mt-8 px-12 py-4 bg-gradient-to-r from-softPink to-elegantPurple text-white text-xl font-poppins rounded-full shadow-[0_0_30px_rgba(255,77,141,0.5)] hover:shadow-[0_0_50px_rgba(255,77,141,0.8)] transition-all font-semibold"
              >
                YES ❤️
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="relative w-full max-w-lg mx-auto rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(255,77,141,0.4)] border-4 border-softPink/50">
                <img
                  src="/images/11.jpeg"
                  alt="Love"
                  className="w-full h-auto object-cover"
                />
              </div>
              <h2 className="text-5xl md:text-7xl font-greatVibes text-transparent bg-clip-text bg-gradient-to-r from-softPink to-roseGold mt-8 mb-4">
                I Love You!
              </h2>
              <p className="text-2xl font-playfair dark:text-gray-300 text-gray-700 italic">
                Here is to a million more memories.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
