import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import ScrollParallax from "@/components/scrollParallax";
import ScrollReveal from "@/components/scrollReveal";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className={`w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-16 overflow-hidden ${jakarta.className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Kiri: Judul, Penjelasan & Tombol */}
        <ScrollReveal variant="left" className="lg:col-span-6 space-y-5">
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
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#181A2A] leading-[1.18] tracking-tight">
              Belajar Bareng Guru
              <br />
              &amp; Sekolah Lebih
              <br />
              Terarah.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-md">
            Anak menggambar di aplikasi lewat kode kelas dari guru, sementara
            sekolah memantau perkembangan dan aktivitasnya lewat dashboard web.
          </p>

          <div className="pt-1">
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center bg-[#181A2A] hover:bg-[#6C47FF] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-colors shadow-xs"
            >
              Masuk Portal Sekolah
            </Link>
          </div>
        </ScrollReveal>

        {/* Kanan: Ilustrasi Maskot, Thumbnail Fitur & Badge Ikon */}
        <ScrollReveal
          variant="right"
          delayMs={100}
          className="lg:col-span-6 flex justify-center"
        >
          <ScrollParallax speed={0.04}>
            <div className="relative w-full max-w-[430px] h-[330px] flex items-center justify-center">
              {/* Latar Lembut di Belakang */}
              <div className="w-[265px] h-[250px] rounded-[42px] bg-[#F3EFFE] border border-purple-100/80" />

              {/* Lingkaran Maskot Tengah */}
              <div className="absolute w-28 h-28 rounded-full bg-white shadow-[0_12px_30px_rgba(24,26,42,0.08)] border-4 border-white flex items-center justify-center p-2 z-10">
                <Image
                  src="/mascot-gajah.png"
                  alt="Maskot Gajah SKETCHOO"
                  width={96}
                  height={76}
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Thumbnail Fitur Mengambang */}
              <div className="absolute top-6 left-10 w-14 h-14 rounded-full bg-white p-1.5 shadow-sm border border-slate-100 animate-float-slow transition-transform duration-300 hover:scale-105">
                <Image
                  src="/image 2.png"
                  alt="Sketch Challenge"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="absolute top-8 right-10 w-14 h-14 rounded-full bg-white p-1.5 shadow-sm border border-slate-100 animate-float-alt transition-transform duration-300 hover:scale-105">
                <Image
                  src="/image 2 (1).png"
                  alt="Jelajah Cilik"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="absolute bottom-8 left-12 w-14 h-14 rounded-full bg-white p-1.5 shadow-sm border border-slate-100 animate-float-alt transition-transform duration-300 hover:scale-105">
                <Image
                  src="/Anak dan Gajah Menggambar Bersama 1.png"
                  alt="Cerita dari Sketsa"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="absolute bottom-10 right-8 w-14 h-14 rounded-full bg-white p-1 shadow-sm border border-slate-100 overflow-hidden animate-float-slow transition-transform duration-300 hover:scale-105">
                <Image
                  src="/mewarnai.jpeg"
                  alt="Mewarnai"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Badge Ikon & Label */}
              <div className="inline-flex items-center gap-1.5 absolute top-20 left-2 bg-[#181A2A] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm animate-float-slow z-20">
                <svg
                  className="w-3.5 h-3.5 text-amber-300"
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
                <span>Sketsa Kucing</span>
              </div>

              <div className="inline-flex items-center gap-1.5 absolute top-14 right-3 bg-[#6C47FF] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm animate-float-alt z-20">
                <svg
                  className="w-3.5 h-3.5 text-purple-100"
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
                <span>Jadi Cerita</span>
              </div>

              <div className="inline-flex items-center gap-1.5 absolute bottom-20 right-2 bg-[#181A2A] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm animate-float-slow z-20">
                <svg
                  className="w-3.5 h-3.5 text-emerald-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>Kode Kelas Guru</span>
              </div>
            </div>
          </ScrollParallax>
        </ScrollReveal>
      </div>
    </section>
  );
}