"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface AppScreen {
  id: string;
  label: string;
  src: string;
  alt: string;
  topBg: string;
}

const SCREENS: AppScreen[] = [
  {
    id: "home",
    label: "Beranda",
    src: "/screens/app_home.png",
    alt: "Tampilan Beranda aplikasi mobile SKETCHOO",
    topBg: "bg-[#F8F7FE]",
  },
  {
    id: "story",
    label: "Sketch To Story",
    src: "/screens/app_sketch_to_story.png",
    alt: "Tampilan fitur Sketch To Story di aplikasi SKETCHOO",
    topBg: "bg-white",
  },
  {
    id: "challenge",
    label: "Sketch Challenge",
    src: "/screens/app_sketch_challenge.png",
    alt: "Tampilan kanvas gambar Sketch Challenge di aplikasi SKETCHOO",
    topBg: "bg-[#F8F7FE]",
  },
  {
    id: "jelajah",
    label: "Jelajah Cilik",
    src: "/screens/app_kenali_huruf.png",
    alt: "Tampilan permainan Jelajah Cilik di aplikasi SKETCHOO",
    topBg: "bg-[#67B5FA]",
  },
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCREENS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = phoneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 10).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const activeScreen = SCREENS[activeIndex];

  return (
    <div
      className="relative flex flex-col items-center gap-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Interactive 3D Perspective Container (iPhone 13 Frame) */}
      <div
        ref={phoneRef}
        className="relative w-full max-w-[258px] sm:max-w-[268px] shrink-0 select-none transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Side Hardware Buttons */}
        <span className="absolute -left-[2.5px] top-[84px] w-[2.5px] h-5 bg-[#2A2D3B] rounded-l-sm" />
        <span className="absolute -left-[2.5px] top-[118px] w-[2.5px] h-9 bg-[#2A2D3B] rounded-l-sm" />
        <span className="absolute -left-[2.5px] top-[162px] w-[2.5px] h-9 bg-[#2A2D3B] rounded-l-sm" />
        <span className="absolute -right-[2.5px] top-[132px] w-[2.5px] h-12 bg-[#2A2D3B] rounded-r-sm" />

        {/* Outer Aluminum Rim */}
        <div className="rounded-[40px] p-[2.5px] bg-gradient-to-b from-[#454959] via-[#1C1E28] to-[#3B3E4D] shadow-[0_26px_60px_rgba(108,71,255,0.18)]">
          {/* Classic Balanced iPhone 13 Black Bezel */}
          <div className="rounded-[37.5px] p-[8px] bg-[#0B0C10]">
            {/* Screen */}
            <div className="relative rounded-[30px] bg-white overflow-hidden flex flex-col">
              {/* Top Status Bar + Flush iPhone 13 Notch */}
              <div
                className={`relative h-6 px-4 flex items-center justify-between transition-colors duration-300 ${activeScreen.topBg}`}
              >
                <span className="text-[9px] font-bold text-[#181A2A]/85">
                  9:41
                </span>

                {/* iPhone 13 Notch */}
                <div className="self-start w-[88px] h-[17px] bg-[#0B0C10] rounded-b-[12px] flex items-center justify-center gap-2 px-2">
                  <span className="w-7 h-[2.5px] rounded-full bg-[#222534]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#161B2E] ring-1 ring-[#2B3556]" />
                </div>

                <div className="flex items-center gap-1">
                  <span className="w-2 h-1.5 rounded-[2px] bg-[#181A2A]/75" />
                  <span className="w-3 h-2 rounded-[3px] border border-[#181A2A]/75 p-[1px]">
                    <span className="block w-full h-full bg-[#181A2A]/80 rounded-[1px]" />
                  </span>
                </div>
              </div>

              {/* Horizontal Slide Carousel with Depth Scale */}
              <div className="relative w-full aspect-[390/790] bg-white overflow-hidden">
                <div
                  className="flex h-full transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
                >
                  {SCREENS.map((screen, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={screen.id}
                        className={`relative w-full h-full shrink-0 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive ? "scale-100" : "scale-[0.94]"
                        }`}
                      >
                        <Image
                          src={screen.src}
                          alt={screen.alt}
                          fill
                          priority={idx === 0}
                          sizes="258px"
                          className="object-contain object-top"
                        />
                      </div>
                    );
                  })}
                </div>

                {!isPaused && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black/5 z-10">
                    <div
                      key={activeIndex}
                      className="h-full bg-[#6C47FF] animate-slider-progress"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Single-Row Screen Switcher Pills */}
      <div className="flex items-center justify-center gap-1 bg-white/95 backdrop-blur-sm p-1 rounded-full border border-slate-200/80 shadow-sm whitespace-nowrap">
        {SCREENS.map((screen, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setIsPaused(true);
              }}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all duration-200 cursor-pointer active:scale-95 ${
                isActive
                  ? "bg-[#6C47FF] text-white shadow-sm shadow-purple-500/30"
                  : "text-slate-600 hover:text-[#6C47FF]"
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
