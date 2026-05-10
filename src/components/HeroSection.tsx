"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Glow & Cinematic Light Leak */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[100vw] h-[100vh] bg-gradient-to-br from-[#ffb3c6]/20 via-transparent to-transparent mix-blend-overlay dark:from-[#ffb3c6]/10" />
        <div className="absolute bottom-0 right-0 w-[80vw] h-[80vh] bg-gradient-to-tl from-elegantPurple/30 via-transparent to-transparent mix-blend-color-dodge opacity-60" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-softPink/20 dark:bg-softPink/10 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[60vw] h-[60vw] md:w-[30vw] md:h-[30vw] bg-elegantPurple/20 dark:bg-elegantPurple/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      <div className="container relative z-10 px-4 py-32 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="glass dark:glass-dark p-8 md:p-16 rounded-3xl max-w-4xl w-full mx-auto shadow-2xl relative overflow-hidden group"
        >
          {/* Glass shine effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="mb-8 flex justify-center"
          >
            <Heart className="w-16 h-16 text-softPink fill-softPink drop-shadow-[0_0_15px_rgba(255,77,141,0.5)]" />
          </motion.div>

          <h1 className="text-5xl md:text-8xl font-greatVibes mb-6 dark:text-white text-gray-900 tracking-wider">
            Shubham{" "}
            <span className="text-softPink inline-block text-2xl md:text-4xl font-playfair mx-4">Jiju</span>{" "}
            <span className="text-softPink inline-block mx-4 font-playfair">&</span>{" "}
            Prabha{" "}
            <span className="text-softPink inline-block text-2xl md:text-4xl font-playfair mx-2">Didi</span>
          </h1>

          <p className="text-xl md:text-3xl font-playfair italic mb-10 text-gray-700 dark:text-gray-300">
            "Happy Anniversary, Our Loved Ones"
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-softPink to-roseGold text-white rounded-full font-poppins font-medium tracking-wide shadow-[0_0_20px_rgba(255,77,141,0.4)] hover:shadow-[0_0_30px_rgba(255,77,141,0.6)] transition-all duration-300"
          >
            Celebrate Our Loved Ones
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
