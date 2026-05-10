"use client";

import { motion } from "framer-motion";
import { MessageCircle, Flower2, Utensils, Gem, PartyPopper, Heart } from "lucide-react";

const events = [
  { id: 1, title: "Class 10", date: "School Days", icon: <Flower2 className="w-6 h-6" />, desc: "First met in school, innocent smiles and shy hellos.", img: "/images/15.jpeg" },
  { id: 2, title: "Class 12", date: "Growing Closer", icon: <MessageCircle className="w-6 h-6" />, desc: "Late night calls and dreams of a future together.", img: "/images/10.jpeg" },
  { id: 3, title: "Our Journey", date: "Together", icon: <Gem className="w-6 h-6" />, desc: "Every moment with you is a beautiful memory.", img: "/images/17.jpeg" },
  { id: 4, title: "Anniversary", date: "Today", icon: <PartyPopper className="w-6 h-6" />, desc: "Still together, still in love, still each other's.", img: "/images/9.jpeg" },
];

export default function LoveStoryTimeline() {
  return (
    <section id="story" className="py-24 relative">
      <div className="container px-4 mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-playfair text-center mb-16 dark:text-white text-gray-900">
          Our <span className="text-softPink italic">Journey</span>
        </h2>

        <div className="relative">
          {/* Glowing Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-softPink via-roseGold to-elegantPurple rounded-full shadow-[0_0_15px_#ff4d8d]" />

          <div className="space-y-24">
            {events.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, type: "spring" }}
                  className={`flex items-center w-full ${isEven ? "justify-start" : "justify-end"} relative`}
                >
                  <div className={`w-1/2 ${isEven ? "pr-12 text-right" : "pl-12 text-left"} relative`}>
                    <div className="glass dark:glass-dark p-6 rounded-2xl hover:shadow-[0_0_30px_rgba(255,77,141,0.3)] transition-shadow duration-500 inline-block w-full md:w-[80%] relative z-10 group overflow-hidden border border-white/20">
                      {/* Frosted glass authentic noise */}
                      <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                      
                      {event.img && (
                        <div className="w-full mb-6 rounded-xl overflow-hidden relative border border-white/10 shadow-inner z-10">
                          <img 
                            src={event.img} 
                            alt={event.title} 
                            className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      )}

                      <h3 className="text-2xl font-playfair font-semibold dark:text-white text-gray-900 relative z-10">{event.title}</h3>
                      <p className="text-softPink font-poppins text-sm mb-2 relative z-10">{event.date}</p>
                      <p className="text-gray-600 dark:text-gray-300 font-poppins text-sm relative z-10">{event.desc}</p>
                    </div>

                    {/* Timeline Icon Marker */}
                    <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-deepBlack border-4 border-softPink rounded-full flex items-center justify-center text-softPink shadow-[0_0_15px_#ff4d8d] z-20"
                      style={{ [isEven ? "right" : "left"]: "-24px" }}
                    >
                      {event.icon}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
