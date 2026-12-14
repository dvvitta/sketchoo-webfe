"use client";

import { useState } from "react";
import ScrollParallax from "@/components/scrollParallax";
import ScrollReveal from "@/components/scrollReveal";

interface SketchItem {
  id: string;
  name: string;
  accuracy: string;
  title: string;
  excerpt: string;
  moral: string;
  pathD: string;
}

const SKETCH_ITEMS: SketchItem[] = [
  {
    id: "cat",
    name: "Kucing",
    accuracy: "94%",
    title: "Kiko si Kucing Penolong",
    excerpt:
      "Pagi itu Kiko mendengar suara cicitan kecil di balik semak taman dan membantu anak burung pulang.",
    moral: "Menolong sesama selalu membawa kebahagiaan.",
    pathD:
      "M58 68 L48 32 L78 52 C88 48 112 48 122 52 L152 32 L142 68 C154 80 156 106 142 124 C128 140 72 140 58 124 C44 106 46 80 58 68 Z M78 88 A4 4 0 1 0 78 96 A4 4 0 1 0 78 88 M122 88 A4 4 0 1 0 122 96 A4 4 0 1 0 122 88 M86 108 Q100 120 114 108 M42 96 L18 92 M42 106 L18 110 M158 96 L182 92 M158 106 L182 110",
  },
  {
    id: "rabbit",
    name: "Kelinci",
    accuracy: "92%",
    title: "Lala Berbagi Wortel",
    excerpt:
      "Lala menemukan kebun wortel yang segar dan mengajak semua teman hutannya makan bersama.",
    moral: "Berbagi membuat persahabatan makin hangat.",
    pathD:
      "M78 72 C68 24 92 22 92 70 M108 70 C108 22 132 24 122 72 M64 96 C64 72 136 72 136 96 C136 128 118 140 100 140 C82 140 64 128 64 96 Z M84 96 A4 4 0 1 0 84 104 A4 4 0 1 0 84 96 M116 96 A4 4 0 1 0 116 104 A4 4 0 1 0 116 96 M92 114 Q100 122 108 114",
  },
  {
    id: "house",
    name: "Rumah",
    accuracy: "96%",
    title: "Rumah Pelangi di Bukit",
    excerpt:
      "Di puncak bukit hijau berdiri rumah hangat tempat Bimo dan sahabatnya menggambar setiap sore.",
    moral: "Keluarga adalah tempat pulang paling nyaman.",
    pathD:
      "M34 86 L100 32 L166 86 Z M50 86 L50 144 L150 144 L150 86 M86 144 L86 108 L114 108 L114 144 M62 98 L78 98 L78 114 L62 114 Z M122 98 L138 98 L138 114 L122 114 Z",
  },
  {
    id: "tree",
    name: "Pohon",
    accuracy: "95%",
    title: "Pohon Rindang Sahabat Hutan",
    excerpt:
      "Pohon jati muda rajin minum air hujan hingga tumbuh tinggi dan memberi tempat berteduh bagi burung.",
    moral: "Merawat tanaman berarti merawat masa depan.",
    pathD:
      "M90 146 L90 96 M110 146 L110 96 M68 96 C46 96 40 68 62 56 C62 32 94 24 110 38 C128 24 156 40 146 62 C164 74 152 100 130 96 Z",
  },
  {
    id: "flower",
    name: "Bunga",
    accuracy: "93%",
    title: "Mawar dan Lebah Kecil",
    excerpt:
      "Bunga taman mekar ceria di pagi hari dan berbagi serbuk sari dengan lebah pekerja.",
    moral: "Saling membantu membuat pekerjaan terasa ringan.",
    pathD:
      "M100 148 L100 94 M100 122 Q122 112 126 124 Q112 132 100 122 M100 66 A14 14 0 1 0 100 94 A14 14 0 1 0 100 66 M100 50 C88 32 112 32 100 50 M122 64 C140 52 144 76 122 76 M114 96 C132 106 116 122 106 102 M86 96 C68 106 84 122 94 102 M78 64 C60 52 56 76 78 76",
  },
  {
    id: "fish",
    name: "Ikan",
    accuracy: "91%",
    title: "Nimo di Sungai Jernih",
    excerpt:
      "Nimo berenang lincah melewati batu sungai dan mengajak teman-temannya menjaga kebersihan air.",
    moral: "Menjaga kebersihan alam melindungi semua makhluk.",
    pathD:
      "M42 86 C64 56 116 56 138 86 C116 116 64 116 42 86 Z M138 86 L166 64 L160 86 L166 108 Z M72 80 A4 4 0 1 0 72 88 A4 4 0 1 0 72 80 M88 76 Q96 88 88 98",
  },
];

export default function ExploreSection() {
  const [selectedId, setSelectedId] = useState<string>("cat");
  const activeItem =
    SKETCH_ITEMS.find((item) => item.id === selectedId) ?? SKETCH_ITEMS[0];

  return (
    <section
      id="eksplorasi"
      className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-16 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left: Live Animated AI Sketchpad Pipeline Visual */}
        <ScrollReveal variant="left" className="lg:col-span-6">
          <ScrollParallax speed={0.05}>
            <div className="relative rounded-3xl bg-[#F7F5FF] border border-purple-100 p-6 sm:p-8 overflow-hidden">
              {/* Subtle Sketchpad Dot Grid */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "radial-gradient(#D8CEF8 1.2px, transparent 1.2px)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* Animated Dashed Connector SVG behind cards */}
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none text-[#6C47FF]/35"
                viewBox="0 0 460 320"
                fill="none"
              >
                <path
                  d="M115 72 Q175 110 190 135"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
                <path
                  d="M345 72 Q285 110 270 135"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
                <path
                  d="M115 248 Q175 210 190 185"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
                <path
                  d="M345 248 Q285 210 270 185"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
              </svg>

              {/* Top & Bottom AI Pipeline Badges */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
                <span className="bg-white border border-purple-100 px-3 py-1.5 rounded-xl shadow-sm text-[11px] font-bold text-[#181A2A] animate-float-slow">
                  ✏️ Goresan Anak
                </span>
                <span className="bg-[#6C47FF] text-white px-3 py-1.5 rounded-xl shadow-sm text-[11px] font-bold animate-float-alt">
                  🧠 Deteksi CNN ({activeItem.accuracy})
                </span>
              </div>

              {/* Center Live Drawing Paper */}
              <div className="relative z-10 mx-auto w-full max-w-[230px] aspect-[4/3] rounded-2xl bg-white border border-purple-100 shadow-[0_16px_40px_rgba(108,71,255,0.12)] flex items-center justify-center p-4">
                <svg
                  key={activeItem.id}
                  viewBox="0 0 200 170"
                  className="w-full h-full"
                  fill="none"
                >
                  <path
                    d={activeItem.pathD}
                    stroke="#6C47FF"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-sketch-draw"
                  />
                </svg>
                <span className="absolute bottom-2.5 right-3 text-[10px] font-bold text-slate-400">
                  Kanvas SKETCHOO
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2 mt-5">
                <span className="bg-[#FEF6DC] border border-amber-200 px-3 py-1.5 rounded-xl text-[11px] font-bold text-[#9A6B00] animate-float-alt">
                  📖 Fabel Interaktif
                </span>
                <span className="bg-white border border-purple-100 px-3 py-1.5 rounded-xl shadow-sm text-[11px] font-bold text-emerald-700 animate-float-slow">
                  ✨ Pesan Moral
                </span>
              </div>
            </div>
          </ScrollParallax>
        </ScrollReveal>

        {/* Right: Interactive Object Chips + Live Story Output */}
        <ScrollReveal variant="right" delayMs={120} className="lg:col-span-6 space-y-5">
          <div className="space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181A2A] leading-[1.18] tracking-tight">
              Sketsa, Kenali Objek,
              <br />
              Lalu Jadi Cerita.
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-md">
              Pilih salah satu objek di bawah untuk melihat bagaimana SKETCHOO
              menggambar ulang dan merangkai ceritanya otomatis.
            </p>
          </div>

          {/* 1-Tap Object Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {SKETCH_ITEMS.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#6C47FF] text-white shadow-sm shadow-purple-500/30 -translate-y-0.5"
                      : "bg-[#F7F5FF] text-[#181A2A] border border-purple-100 hover:border-[#6C47FF]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Live Story Result Card */}
          <div
            key={activeItem.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-[0_12px_32px_rgba(24,26,42,0.05)] space-y-2 animate-card-swap"
          >
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-[#6C47FF] bg-[#EFEAFE] px-2.5 py-0.5 rounded-full">
                Terdeteksi: {activeItem.name} ({activeItem.accuracy})
              </span>
              <span className="text-slate-400">Sketch To Story</span>
            </div>
            <h3 className="text-base font-extrabold text-[#181A2A]">
              {activeItem.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeItem.excerpt}
            </p>
            <p className="text-xs font-semibold text-amber-700 pt-1">
              Pesan moral: &ldquo;{activeItem.moral}&rdquo;
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
