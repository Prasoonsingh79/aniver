"use client";

import { motion } from "framer-motion";

export default function PlacesVisitedMap() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#0a0a0a] relative">
      <div className="container px-4 mx-auto">
        <h2 className="text-4xl md:text-6xl font-playfair text-center mb-16 dark:text-white text-gray-900">
          Map of <span className="text-softPink italic">Our Love</span>
        </h2>

        <motion.div 
          initial={{ opacity: 0, y: 50, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative w-full max-w-xl mx-auto rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] bg-white p-4 pb-12 dark:bg-[#1a1a1a]"
        >
          {/* Tape Sticker Effect */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/70 backdrop-blur-md rotate-[3deg] shadow-sm z-20 border border-white/20 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/worn-dots.png')] opacity-20 mix-blend-overlay" />
          </div>

          <img 
            src="/images/13.jpeg" 
            alt="Map of Our Love" 
            className="w-full h-auto object-contain block relative z-10 rounded-sm"
          />
          
          <p className="absolute bottom-3 left-0 w-full text-center font-greatVibes text-2xl text-gray-800 dark:text-gray-200 drop-shadow-sm z-10">
            From school to forever, every path led me to you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
