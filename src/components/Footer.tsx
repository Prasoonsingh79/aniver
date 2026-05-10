"use client";

import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/10 relative z-10 bg-white/5 dark:bg-black/20 backdrop-blur-md">
      <div className="container mx-auto px-4 text-center">
        <p className="font-poppins flex items-center justify-center gap-2 dark:text-gray-400 text-gray-600">
          Made with <Heart className="w-4 h-4 text-softPink fill-softPink animate-pulse" /> for 
          <span className="font-greatVibes text-xl text-softPink ml-1">Shubham & Prabha</span>
        </p>
      </div>
    </footer>
  );
}
