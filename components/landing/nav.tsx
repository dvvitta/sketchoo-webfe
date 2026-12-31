"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "#eksplorasi", label: "Coba Gambar" },
  { href: "#fitur", label: "Fitur" },
  { href: "#tentang", label: "Untuk Sekolah" },
  { href: "#faq", label: "FAQ" },
];

export default function LandingNav() {
  const [open, setOpen] = useState(false);

  // Tema gelap hanya milik dashboard; landing page selalu terang.
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  return (
    <header className="font-sans fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto max-w-[1200px] rounded-[28px] bg-white px-3 py-2 text-[#2b1a78] shadow-[0_10px_30px_-12px_rgba(43,26,120,0.35)] sm:pl-5"
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="#beranda" className="shrink-0" onClick={() => setOpen(false)}>
            <Image src="/logo-sketchoo.webp" alt="SKETCHOO" width={560} height={302} preload className="h-11 w-auto sm:h-12" />
          </Link>

          <div className="hidden items-center gap-7 text-[15px] font-semibold md:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="decoration-[#ff5d8a] decoration-[3px] underline-offset-[6px] hover:underline">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/auth/login"
              className="rounded-full bg-[#2b1a78] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6c47ff] sm:px-6"
            >
              Masuk
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-landing"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-[#efeaff] md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div id="menu-landing" className="flex flex-col pb-2 pt-3 text-lg font-semibold md:hidden">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-2xl px-3 py-3 active:bg-[#efeaff]">
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
