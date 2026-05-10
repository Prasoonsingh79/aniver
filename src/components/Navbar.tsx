"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Heart, Moon, Sun } from "lucide-react";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const [isDark, setIsDark] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const navItems = [
    { name: "Story", href: "#story" },
    { name: "Gallery", href: "#gallery" },
    { name: "Letter", href: "#letter" },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-center"
    >
      <div className="glass dark:glass-dark rounded-full px-6 py-3 flex items-center justify-between w-full max-w-3xl shadow-lg border border-white/20 dark:border-white/10">
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-greatVibes text-2xl font-bold dark:text-white text-gray-900 group-hover:text-softPink transition-colors">S</span>
          <Heart className="w-4 h-4 text-softPink fill-softPink animate-pulse" />
          <span className="font-greatVibes text-2xl font-bold dark:text-white text-gray-900 group-hover:text-softPink transition-colors">P</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-poppins text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-softPink dark:hover:text-softPink transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-softPink transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Toggle Theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-roseGold" />
          ) : (
            <Moon className="w-5 h-5 text-elegantPurple" />
          )}
        </button>
      </div>
    </motion.nav>
  );
}
