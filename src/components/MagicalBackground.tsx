"use client";

import { motion } from "framer-motion";

export default function MagicalBackground() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/14.jpeg"
          alt="Magical Moments"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
        <div className="absolute inset-0 bg-softPink/10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-5xl md:text-7xl font-greatVibes text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] mb-6"
          >
            Every moment with you feels magical
          </motion.p>
          <p className="text-lg md:text-xl font-poppins text-white/80 drop-shadow-lg">
            You are my forever, my always, my everything.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
