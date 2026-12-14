"use client";

import { useState } from "react";
import ScrollReveal from "@/components/scrollReveal";

const FAQS = [
  {
    question: "Apa itu SKETCHOO?",
    answer:
      "SKETCHOO adalah aplikasi edukasi mobile berbasis Flutter untuk anak usia dini yang menggabungkan aktivitas menggambar (Digital Sketchpad) dengan Computer Vision dan NLP untuk membuat cerita fabel interaktif.",
  },
  {
    question: "Bagaimana cara anak mulai bermain?",
    answer:
      "Unduh SKETCHOO gratis dari Google Play Store, lalu masuk dengan akun yang sudah ada atau daftar menggunakan kode kelas dari guru.",
  },
  {
    question: "Gambar apa saja yang dikenali oleh AI?",
    answer:
      "Model CNN mengenali 10 objek populer anak (kelinci, burung, wajah, mobil, pohon, rumah, kucing, anjing, bunga, ikan) dan didukung fallback Gemini Vision.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [emailInput, setEmailInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubmitted(true);
    setEmailInput("");
  };

  return (
    <section
      id="faq"
      className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Headline with Doodle + Email/Question Pill Bar (00:14-00:15 in Video) */}
        <ScrollReveal variant="left" className="lg:col-span-5 space-y-4">
          <div className="relative inline-block">
            <svg
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -right-8 w-8 h-8 text-[#F59E0B]"
              viewBox="0 0 36 36"
              fill="none"
            >
              <path
                d="M8 20 L12 8 M17 17 L24 9 M22 25 L31 21"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181A2A] leading-tight tracking-tight">
              Ada Pertanyaan
              <br />
              Soal SKETCHOO?
            </h2>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
            Tinggalkan email Anda atau langsung tanya asisten chatbot di pojok
            kanan bawah.
          </p>

          <form
            onSubmit={handleAskSubmit}
            className="bg-white rounded-full p-1.5 pl-5 border border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.05)] flex items-center gap-2 max-w-sm"
          >
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Masukkan Email Anda"
              className="flex-1 min-w-0 text-xs sm:text-sm text-[#181A2A] placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#181A2A] hover:bg-[#6C47FF] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors cursor-pointer shrink-0"
            >
              Kirim
            </button>
          </form>

          {submitted && (
            <p className="text-xs font-semibold text-emerald-600">
              Terima kasih! Tim kami siap menghubungi Anda di email tersebut.
            </p>
          )}
        </ScrollReveal>

        {/* Right: Clean Divider Accordion Rows with Right Arrows (00:14-00:15 in Video) */}
        <ScrollReveal variant="right" delayMs={120} className="lg:col-span-7 space-y-4">
          <p className="text-sm font-medium text-slate-500">
            Mungkin pertanyaan Anda sudah terjawab di sini, cek di bawah:
          </p>

          <div className="divide-y divide-slate-200 border-b border-slate-200">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#181A2A] group-hover:text-[#6C47FF] transition-colors">
                      {item.question}
                    </span>
                    <span className="text-slate-500 group-hover:text-[#6C47FF] shrink-0 transition-transform">
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-90 text-[#6C47FF]" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-2.5 text-sm text-slate-500 leading-relaxed pr-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
