"use client";

import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center my-24">
      {/* Fallback Image/Video container */}
      <div className="absolute inset-0 w-full h-full bg-deepBlack">
        {/* Placeholder for video, using a dark romantic image for now if video fails */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-luminosity scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deepBlack via-transparent to-deepBlack" />
        <div className="absolute inset-0 bg-softPink/10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 container px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-playfair text-white font-light italic mb-6 drop-shadow-lg">
            "Every moment with you feels magical."
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-softPink to-transparent mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}
