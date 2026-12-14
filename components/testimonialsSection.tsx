"use client";

import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "@/components/scrollReveal";

interface HighlightCard {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const HIGHLIGHTS: HighlightCard[] = [
  {
    quote:
      "Anak jadi lebih antusias latihan memegang stylus dan menggambar bentuk sederhana karena hasilnya langsung berubah jadi cerita.",
    name: "Fokus Motorik",
    role: "Sketch Challenge",
    avatar: "/image 2.png",
  },
  {
    quote:
      "Setiap sketsa yang dikenali model AI langsung dirangkai menjadi kisah fabel pendek dengan pesan moral yang mudah dipahami.",
    name: "Literasi Dini",
    role: "Sketch To Story",
    avatar: "/Anak dan Gajah Menggambar Bersama 1.png",
  },
  {
    quote:
      "Guru bisa membagikan kode kelas agar anak langsung masuk ke ruang belajar yang aman, bebas iklan, dan terpantau dari portal.",
    name: "Siap untuk Kelas",
    role: "Portal Sekolah",
    avatar: "/mascot-gajah.png",
  },
  {
    quote:
      "Dengan dukungan 10 kelas sketsa QuickDraw dan fallback Gemini Vision, gambar anak tetap direspons kreatif tanpa macet.",
    name: "AI Adaptif",
    role: "Computer Vision + NLP",
    avatar: "/image 2 (1).png",
  },
];

export default function TestimonialsSection() {
  const [startIdx, setStartIdx] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const visibleCards = [
    HIGHLIGHTS[startIdx % HIGHLIGHTS.length],
    HIGHLIGHTS[(startIdx + 1) % HIGHLIGHTS.length],
    HIGHLIGHTS[(startIdx + 2) % HIGHLIGHTS.length],
  ];

  const handlePrev = () => {
    setDirection("prev");
    setStartIdx((prev) => (prev - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length);
  };

  const handleNext = () => {
    setDirection("next");
    setStartIdx((prev) => (prev + 1) % HIGHLIGHTS.length);
  };

  return (
    <section className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
      {/* Header Row with Left Doodle & Right Carousel Arrows (00:11-00:13 in Video) */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
        <ScrollReveal variant="left" className="relative inline-block">
          <svg
            aria-hidden="true"
            className="hidden sm:block absolute -top-5 -left-6 w-8 h-8 text-[#6C47FF]"
            viewBox="0 0 36 36"
            fill="none"
          >
            <path
              d="M28 20 L24 8 M19 17 L12 9 M14 25 L5 21"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181A2A] leading-tight tracking-tight">
            Manfaat Nyata di Setiap
            <br />
            Aktivitas SKETCHOO.
          </h2>
        </ScrollReveal>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Geser kartu sebelumnya"
            className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#6C47FF] text-slate-600 hover:text-[#6C47FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Geser kartu berikutnya"
            className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#6C47FF] text-slate-600 hover:text-[#6C47FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 3-Card Row with Smooth Slide Animation */}
      <div
        key={startIdx}
        className={`grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 ${direction === "next" ? "animate-slide-right" : "animate-slide-left"
          }`}
      >
        {visibleCards.map((card) => (
          <article
            key={card.name}
            className="bg-white rounded-2xl border border-slate-100 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] flex flex-col justify-between space-y-5 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <span className="block text-3xl font-black leading-none text-[#6C47FF]">
                &ldquo;
              </span>
              <p className="text-sm text-slate-600 leading-relaxed">
                {card.quote}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-[#F7F5FF] p-1 border border-slate-100 shrink-0 overflow-hidden">
                <Image
                  src={card.avatar}
                  alt={card.name}
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#181A2A]">
                  {card.name}
                </p>
                <p className="text-[11px] font-medium text-slate-400">
                  {card.role}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
