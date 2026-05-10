"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Set to your actual anniversary date
const START_DATE = new Date("2018-06-15T00:00:00").getTime();

export default function CounterSection() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date().getTime();
      const difference = now - START_DATE;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTime({ days, hours, minutes, seconds });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-softPink/5 via-roseGold/5 to-elegantPurple/5" />
      
      <div className="container relative z-10 px-4 mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-playfair mb-12 dark:text-white text-gray-900"
        >
          We've been magical for...
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {timeBlocks.map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="glass dark:glass-dark w-28 h-32 md:w-36 md:h-40 flex flex-col items-center justify-center rounded-2xl border-t border-l border-white/20 shadow-[0_10px_30px_rgba(255,77,141,0.1)] relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-softPink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="text-4xl md:text-6xl font-poppins font-light dark:text-white text-gray-900 tabular-nums relative z-10">
                {block.value}
              </span>
              <span className="text-sm md:text-base font-greatVibes text-softPink mt-2 relative z-10 text-xl">
                {block.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
