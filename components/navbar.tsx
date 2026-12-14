"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { id: "beranda", href: "#beranda", label: "Beranda" },
  { id: "fitur", href: "#fitur", label: "Fitur" },
  { id: "eksplorasi", href: "#eksplorasi", label: "Eksplorasi" },
  { id: "tentang", href: "#tentang", label: "Tentang" },
  { id: "faq", href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      );

      // Scroll-spy for active section indicator
      const offsetY = y + 160;
      let current = "beranda";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offsetY) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-lg shadow-[0_6px_24px_rgba(24,26,42,0.06)] border-b border-purple-100"
          : "bg-[#F7F5FF]/90 backdrop-blur-md border-b border-purple-100/60"
      }`}
    >
      <nav className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 h-18 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#beranda"
          className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <Image
            src="/logo.png"
            alt="Logo SKETCHOO"
            width={220}
            height={140}
            priority
            className="h-14 sm:h-16 md:h-[70px] w-auto object-contain"
          />
        </Link>

        {/* Center Nav Links with Live Scroll-Spy */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors hover:text-[#181A2A] group ${
                  isActive ? "font-bold text-[#181A2A]" : ""
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-[#6C47FF] transition-all duration-300 ${
                    isActive ? "w-5" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Right Pill Pair */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/auth/login"
            className="hidden sm:inline-flex items-center justify-center bg-[#181A2A] hover:bg-[#6C47FF] text-white font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] shadow-sm"
          >
            Masuk
          </Link>
          <a
            href="#faq"
            className="hidden sm:inline-flex items-center justify-center border border-slate-300 hover:border-[#6C47FF] text-[#181A2A] hover:text-[#6C47FF] font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full bg-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
          >
            Unduh App
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#6C47FF] cursor-pointer active:scale-95 transition-transform"
            aria-label="Toggle menu navigasi"
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Razor-Thin Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full bg-gradient-to-r from-[#6C47FF] via-[#9E7BFF] to-[#F59E0B] origin-left transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/70 bg-white px-4 py-4 space-y-2 animate-card-swap">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 px-3 rounded-xl text-sm font-semibold ${
                activeSection === item.id
                  ? "bg-[#F7F5FF] text-[#6C47FF]"
                  : "text-slate-700 hover:bg-[#F7F5FF] hover:text-[#6C47FF]"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2 border-t border-slate-100">
            <Link
              href="/auth/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-center py-2.5 px-4 rounded-full bg-[#181A2A] text-white text-sm font-semibold"
            >
              Masuk Portal
            </Link>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-center py-2.5 px-4 rounded-full border border-slate-300 text-sm font-semibold text-[#181A2A]"
            >
              Unduh App
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
