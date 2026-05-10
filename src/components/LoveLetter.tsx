"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Heart } from "lucide-react";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  const message = "Dear Didi & Jiju,\n\nYou both mean the world to us. Thank you for always being there, for your love, your guidance, and for making every moment special. Seeing your bond inspires us every day.\n\nThis anniversary is a celebration of the beautiful love you share. May your journey together be filled with endless joy, laughter, and unforgettable memories.\n\nWe love you both so much!\n\nWith all our love,\nPrabha & Shubham ❤️";

  return (
    <section id="letter" className="py-32 relative flex items-center justify-center">
      <div className="container px-4 relative z-10 flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-playfair text-center mb-16 dark:text-white text-gray-900">
          Wishes For <span className="text-softPink italic">Didi & Jiju</span>
        </h2>

        {!isOpen ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="group relative flex flex-col items-center gap-4"
          >
            <div className="w-48 h-32 bg-white rounded-md shadow-xl relative overflow-hidden flex items-center justify-center border-2 border-gray-100 group-hover:border-softPink transition-colors">
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[64px] border-l-[96px] border-r-[96px] border-t-gray-200 border-l-transparent border-r-transparent group-hover:border-t-softPink/20 transition-colors" />
              <Mail className="w-12 h-12 text-gray-400 group-hover:text-softPink transition-colors relative z-10" />
            </div>
            <span className="font-poppins font-medium text-lg bg-gradient-to-r from-softPink to-roseGold bg-clip-text text-transparent">
              Open Our Letter 💌
            </span>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="w-full max-w-2xl bg-[#fdfbf7] dark:bg-[#1a1818] p-8 md:p-12 rounded-lg shadow-2xl relative"
          >
            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] pointer-events-none rounded-lg" />
            
            <Heart className="absolute top-6 right-6 w-8 h-8 text-softPink/30 fill-softPink/30" />
            
            <p className="font-greatVibes text-2xl md:text-4xl text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line">
              {message}
            </p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              onClick={() => setIsOpen(false)}
              className="mt-12 text-sm font-poppins text-gray-500 hover:text-softPink transition-colors border-b border-transparent hover:border-softPink"
            >
              Close Letter
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
