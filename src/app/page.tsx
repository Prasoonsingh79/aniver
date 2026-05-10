"use client";

import { useEffect, useState } from "react";
import IntroScreen from "@/components/IntroScreen";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import LoveStoryTimeline from "@/components/LoveStoryTimeline";
import MemoryGallery from "@/components/MemoryGallery";
import CounterSection from "@/components/CounterSection";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingCursor from "@/components/FloatingCursor";
import LoveLetter from "@/components/LoveLetter";
import VideoSection from "@/components/VideoSection";
import MemoryAlbum from "@/components/MemoryAlbum";
import FallingPetals from "@/components/FallingPetals";
import PlacesVisitedMap from "@/components/PlacesVisitedMap";
import StarrySky from "@/components/StarrySky";
import FinalSurprise from "@/components/FinalSurprise";
import Footer from "@/components/Footer";
import FilmGrain from "@/components/FilmGrain";
import MagicalBackground from "@/components/MagicalBackground";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white dark:bg-deepBlack transition-colors duration-1000">
      {/* Theme Toggle is placed in Navbar */}
      
      {showIntro && <IntroScreen onComplete={() => setShowIntro(false)} />}
      
      <MusicPlayer autoPlay />

      {!showIntro && (
        <>
          <FilmGrain />
          <FloatingCursor />
          <Navbar />
          <FallingPetals />
          <StarrySky />
          
          <div className="relative z-10">
            <HeroSection />
            <VideoSection />
            <CounterSection />
            <LoveStoryTimeline />
            <MagicalBackground />
            <MemoryGallery />
            <LoveLetter />
            <MemoryAlbum />
            <PlacesVisitedMap />
            <FinalSurprise />
            <Footer />
          </div>
        </>
      )}
    </main>
  );
}
