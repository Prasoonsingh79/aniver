"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const pages = [
  { id: 1, text: "Together forever and always.", img: "/images/1.jpeg", innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 2, text: "Stay with me, always and forever.", img: "/images/2.jpeg", innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 3, text: "I choose you, today and every day.", img: "/images/3.jpeg", innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 4, text: "You are my always and forever.", img: "/images/4.jpeg", innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 5, text: "Together is where we belong.", img: "/images/5.jpeg", innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 6, text: "Endless love, endless us.", img: "/images/6.jpeg", innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 7, text: "Stay together, stay in love.", img: "/images/7.jpeg", innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 8, text: "Always and forever, you and me.", img: "/images/8.jpeg", innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 9, text: "Every cup of tea is sweeter with you.", img: "/images/9.jpeg", innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 10, text: "You are my ocean of happiness.", img: "/images/10.jpeg", innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 11, text: "Our journey has just begun.", img: "/images/11.jpeg", innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 12, text: "Little moments, big memories. You & me, forever.", img: "/images/12.jpeg", innerRotate: 0, scale: 1, objectPos: "center top" },
];

export default function MemoryAlbum() {
  const [currentPage, setCurrentPage] = useState(0);

  const next = () => setCurrentPage((p) => (p + 1) % pages.length);
  const prev = () => setCurrentPage((p) => (p - 1 + pages.length) % pages.length);

  return (
    <section className="py-24 overflow-hidden">
      <div className="container px-4 mx-auto max-w-5xl">
        <h2 className="text-4xl md:text-6xl font-playfair text-center mb-16 dark:text-white text-gray-900">
          Our <span className="text-softPink italic">Storybook</span>
        </h2>

        <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center perspective-[1000px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col md:flex-row bg-white dark:bg-[#111] shadow-2xl rounded-xl overflow-hidden origin-left"
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative">
                <img 
                  src={pages[currentPage].img} 
                  alt="Memory" 
                  className="w-full h-full object-cover origin-center"
                  style={{
                    transform: `scale(${pages[currentPage].scale}) rotate(${pages[currentPage].innerRotate}deg)`,
                    objectPosition: pages[currentPage].objectPos
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
              </div>
              
              {/* Text Side */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-8 md:p-16 relative bg-[#faf9f6] dark:bg-[#1a1a1a]">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] pointer-events-none" />
                <p className="text-3xl md:text-5xl font-greatVibes text-center text-gray-800 dark:text-gray-200 leading-relaxed">
                  {pages[currentPage].text}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-16 z-20">
            <button onClick={prev} className="p-3 rounded-full bg-white/10 backdrop-blur-sm text-gray-800 dark:text-white hover:bg-softPink hover:text-white transition-colors shadow-lg">
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:-right-16 z-20">
            <button onClick={next} className="p-3 rounded-full bg-white/10 backdrop-blur-sm text-gray-800 dark:text-white hover:bg-softPink hover:text-white transition-colors shadow-lg">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="flex justify-center gap-2 mt-8">
          {pages.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentPage ? 'bg-softPink' : 'bg-gray-300 dark:bg-gray-700'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
