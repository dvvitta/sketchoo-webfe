import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#6C47FF] text-white pt-14 pb-8 px-5 sm:px-8">
      <div className="max-w-[1040px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/20">
          {/* Col 1: Brand + Tagline */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link
              href="#beranda"
              className="inline-flex items-center bg-white rounded-2xl px-3.5 py-2"
            >
              <Image
                src="/logo.png"
                alt="Logo SKETCHOO"
                width={180}
                height={115}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm text-purple-100 leading-relaxed max-w-xs">
              Media edukasi menggambar dan bercerita interaktif berbasis AI
              untuk anak usia dini.
            </p>
          </div>

          {/* Col 2: Aplikasi */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Aplikasi</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-purple-100">
              <li>
                <Link href="#beranda" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="#fitur" className="hover:text-white transition-colors">
                  Fitur
                </Link>
              </li>
              <li>
                <Link href="#eksplorasi" className="hover:text-white transition-colors">
                  Eksplorasi
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Fitur */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Mode Belajar</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-purple-100">
              <li>Sketch Challenge</li>
              <li>Jelajah Cilik</li>
              <li>Sketch To Story</li>
            </ul>
          </div>

          {/* Col 4: Dukungan */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Dukungan</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-purple-100">
              <li>
                <Link href="/auth/login" className="hover:text-white transition-colors">
                  Portal Sekolah
                </Link>
              </li>
              <li>
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Google Play
                </a>
              </li>
              <li>
                <Link href="#tentang" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Info + Circular White Icons (00:16 in Video) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Info Kontak</h3>
            <p className="text-xs sm:text-sm text-purple-100">
              info@sketchoo.com
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="mailto:info@sketchoo.com"
                aria-label="Email SKETCHOO"
                className="w-8 h-8 rounded-full bg-white text-[#6C47FF] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Play SKETCHOO"
                className="w-8 h-8 rounded-full bg-white text-[#6C47FF] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 3.868v16.264c0 .93 1.032 1.49 1.816.986l13.01-8.132a1.16 1.16 0 000-1.972L6.816 2.882C6.032 2.378 5 2.938 5 3.868z" />
                </svg>
              </a>
              <Link
                href="/auth/login"
                aria-label="Portal Sekolah SKETCHOO"
                className="w-8 h-8 rounded-full bg-white text-[#6C47FF] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-purple-100/90">
          Copyright &copy; 2026 SKETCHOO. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
