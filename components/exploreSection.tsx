"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import ScrollParallax from "@/components/scrollParallax";
import ScrollReveal from "@/components/scrollReveal";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface SketchItem {
  id: string;
  name: string;
  title: string;
  excerpt: string;
  moral: string;
  pathD: string;
}

const SKETCH_ITEMS: SketchItem[] = [
  {
    id: "cat",
    name: "Kucing",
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
      className={`w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-16 overflow-hidden ${jakarta.className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Kiri: Kanvas Sketsa & Alur Cerita */}
        <ScrollReveal variant="left" className="lg:col-span-6">
          <ScrollParallax speed={0.04}>
            <div className="relative rounded-3xl bg-[#F8F7FC] border border-slate-200/80 p-5 sm:p-7 overflow-hidden">
              {/* Grid Halus Kertas Gambar */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "radial-gradient(#CBD5E1 1.1px, transparent 1.1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* Badge Tahap Atas */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 bg-white border border-slate-200/90 px-3 py-1.5 rounded-xl text-[11px] font-bold text-slate-700 shadow-2xs">
                  <svg
                    className="w-3.5 h-3.5 text-[#6C47FF]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                  <span>Sketsa Awal</span>
                </span>

                <span className="inline-flex items-center gap-1.5 bg-white border border-slate-200/90 px-3 py-1.5 rounded-xl text-[11px] font-bold text-slate-700 shadow-2xs">
                  <svg
                    className="w-3.5 h-3.5 text-[#6C47FF]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Objek: {activeItem.name}</span>
                </span>
              </div>

              {/* Area Kertas Gambar */}
              <div className="relative z-10 mx-auto w-full max-w-[240px] aspect-[4/3] rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center p-4">
                <svg
                  key={activeItem.id}
                  viewBox="0 0 200 170"
                  className="w-full h-full"
                  fill="none"
                >
                  <path
                    d={activeItem.pathD}
                    stroke="#6C47FF"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-sketch-draw"
                  />
                </svg>
                <span className="absolute bottom-2.5 right-3 text-[10px] font-semibold text-slate-400">
                  Kanvas SKETCHOO
                </span>
              </div>

              {/* Badge Hasil di Bawah */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 bg-[#FEF7E0] border border-amber-200/90 px-3 py-1.5 rounded-xl text-[11px] font-bold text-amber-800">
                  <svg
                    className="w-3.5 h-3.5 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  <span>Cerita Anak</span>
                </span>

                <span className="inline-flex items-center gap-1.5 bg-white border border-slate-200/90 px-3 py-1.5 rounded-xl text-[11px] font-bold text-emerald-700 shadow-2xs">
                  <svg
                    className="w-3.5 h-3.5 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>Nilai Moral</span>
                </span>
              </div>
            </div>
          </ScrollParallax>
        </ScrollReveal>

        {/* Kanan: Pilihan Objek & Cuplikan Cerita */}
        <ScrollReveal
          variant="right"
          delayMs={100}
          className="lg:col-span-6 space-y-5"
        >
          <div className="space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181A2A] leading-[1.18] tracking-tight">
              Mulai dari Corengan,
              <br />
              Tumbuh Jadi Cerita.
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-md">
              Klik salah satu gambar di bawah untuk melihat contoh sketsa dan
              cerita pendek yang muncul di aplikasi.
            </p>
          </div>

          {/* Tombol Pilih Objek */}
          <div className="flex flex-wrap gap-2">
            {SKETCH_ITEMS.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#6C47FF] text-white shadow-xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-[#6C47FF] hover:text-[#6C47FF]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Kartu Cerita */}
          <div
            key={activeItem.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-2.5 animate-card-swap"
          >
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>Cuplikan Cerita</span>
              <span>{activeItem.name}</span>
            </div>

            <h3 className="text-base font-extrabold text-[#181A2A]">
              {activeItem.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeItem.excerpt}
            </p>

            <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs font-semibold text-amber-800">
              <svg
                className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Pesan moral: &ldquo;{activeItem.moral}&rdquo;</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}