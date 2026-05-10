"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Music } from "lucide-react";

export default function MusicPlayer({ autoPlay }: { autoPlay?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  const tryPlay = () => {
    if (startedRef.current) return;
    if (!audioRef.current) return;
    audioRef.current.play().then(() => {
      startedRef.current = true;
      setIsPlaying(true);
    }).catch(() => {});
  };

  useEffect(() => {
    if (autoPlay) {
      tryPlay();
    }
  }, [autoPlay]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (startedRef.current) {
        clearInterval(interval);
        return;
      }
      tryPlay();
    }, 400);
    setTimeout(() => clearInterval(interval), 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const events = ["click", "mousedown", "pointerdown", "touchstart", "keydown", "dblclick"];
    const handleInteraction = () => {
      tryPlay();
      events.forEach(e => document.removeEventListener(e, handleInteraction));
    };
    events.forEach(event => document.addEventListener(event, handleInteraction));
    return () => {
      events.forEach(event => document.removeEventListener(event, handleInteraction));
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} loop src="/music/Tum Hi Ho.mp3" />
      
      <motion.div 
        className="glass dark:glass-dark p-3 rounded-full flex items-center gap-4 shadow-[0_0_20px_rgba(255,77,141,0.3)] hover:shadow-[0_0_30px_rgba(255,77,141,0.5)] transition-shadow border border-white/10"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className={`relative w-12 h-12 rounded-full overflow-hidden border-2 border-deepBlack flex items-center justify-center bg-zinc-800 ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
          {/* Vinyl Record Design */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,#111_40%,#111_100%)] opacity-80" />
          <div className="w-4 h-4 bg-softPink rounded-full z-10" />
          <Music className="absolute w-6 h-6 text-white/20 z-0" />
        </div>

        <div className="pr-2 flex items-center gap-3">
          <div className="hidden sm:block">
            <p className="text-xs font-poppins dark:text-gray-300 text-gray-600 mb-0.5">Now Playing</p>
            <p className="text-sm font-playfair font-semibold dark:text-white text-gray-900 truncate w-24">Tum Hi Ho ✨</p>
          </div>
          
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-softPink text-white flex items-center justify-center hover:bg-roseGold transition-colors shadow-lg"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
