"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const photos = [
  { id: 1, src: "/images/1.jpeg", caption: "Together forever ❤️", rotation: -5, innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 2, src: "/images/2.jpeg", caption: "Stay with me always 🌙", rotation: 3, innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 3, src: "/images/3.jpeg", caption: "You and me forever ✨", rotation: -2, innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 4, src: "/images/4.jpeg", caption: "Always by your side 🌲", rotation: 4, innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 5, src: "/images/5.jpeg", caption: "Together in every life ☁️", rotation: -3, innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 6, src: "/images/6.jpeg", caption: "Our love knows no bounds 🌍", rotation: 2, innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 7, src: "/images/7.jpeg", caption: "Stay together always 💋", rotation: -4, innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 8, src: "/images/8.jpeg", caption: "Yours truly, always 🍃", rotation: 3, innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 9, src: "/images/9.jpeg", caption: "Tea time bliss ☕", rotation: -2, innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 10, src: "/images/10.jpeg", caption: "Ocean breeze 🌊", rotation: 4, innerRotate: -90, scale: 1.35, objectPos: "center 70%" },
  { id: 11, src: "/images/11.jpeg", caption: "Love journey 🚂", rotation: -3, innerRotate: 0, scale: 1, objectPos: "center top" },
  { id: 12, src: "/images/12.jpeg", caption: "Better together ❤️", rotation: 2, innerRotate: 0, scale: 1, objectPos: "center top" },
];

export default function MemoryGallery() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-roseGold/5 dark:bg-transparent relative">
      <div className="container px-4 mx-auto">
        <h2 className="text-4xl md:text-6xl font-playfair text-center mb-16 dark:text-white text-gray-900">
          Scrapbook of <span className="text-softPink italic">Memories</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 p-4 md:p-8">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8, rotate: photo.rotation }}
              whileInView={{ opacity: 1, scale: 1, rotate: photo.rotation }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHovered(photo.id)}
              onHoverEnd={() => setHovered(null)}
              className="relative w-56 sm:w-64 h-72 sm:h-80 bg-[#fbfbf8] p-3 sm:p-4 pb-12 sm:pb-16 shadow-[2px_10px_30px_rgba(0,0,0,0.25)] dark:shadow-[2px_10px_30px_rgba(0,0,0,0.5)] rounded-sm cursor-pointer z-10 transition-z-index group/polaroid"
              style={{ zIndex: hovered === photo.id ? 50 : 10 }}
              whileHover={{ scale: 1.1, rotate: 0, y: -10 }}
            >
              {/* Paper Texture Overlay */}
              <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] pointer-events-none mix-blend-multiply" />
              
              {/* Tape Sticker Effect */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/50 backdrop-blur-md rotate-[-2deg] shadow-sm z-20 border border-white/20 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/worn-dots.png')] opacity-20 mix-blend-overlay" />
                <div className="w-full h-full bg-gradient-to-b from-transparent to-black/5" />
              </div>
              
              <div className="w-full h-full bg-gray-200 overflow-hidden relative border border-gray-100 shadow-inner">
                {/* Photo Glossy Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/40 opacity-0 group-hover/polaroid:opacity-100 transition-opacity duration-700 z-10 pointer-events-none mix-blend-overlay" />
                
                <img 
                  src={photo.src} 
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 relative z-0 origin-center"
                  style={{ 
                    transform: hovered === photo.id 
                      ? `scale(${photo.scale + 0.05}) rotate(${photo.innerRotate}deg)` 
                      : `scale(${photo.scale}) rotate(${photo.innerRotate}deg)`,
                    objectPosition: photo.objectPos
                  }}
                />
              </div>
              
              <p className="absolute bottom-4 left-0 w-full text-center font-greatVibes text-2xl text-gray-800 drop-shadow-sm">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
