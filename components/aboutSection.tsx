import Image from "next/image";
import Link from "next/link";
import ScrollParallax from "@/components/scrollParallax";
import ScrollReveal from "@/components/scrollReveal";

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 sm:py-16 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Headline with Doodle + Dark Pill CTA (00:09-00:10 in Video) */}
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
            Anak berkarya di aplikasi mobile dengan kode kelas dari guru,
            sementara pihak sekolah memantau progres siswa lewat portal web.
          </p>

          <div className="pt-1">
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center bg-[#181A2A] hover:bg-[#6C47FF] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-colors shadow-sm"
            >
              Masuk Portal Sekolah
            </Link>
          </div>
        </ScrollReveal>

        {/* Right: Pale Lavender Blob + Orbiting Avatars & Speech Chips */}
        <ScrollReveal variant="right" delayMs={120} className="lg:col-span-6 flex justify-center">
          <ScrollParallax speed={0.05}>
            <div className="relative w-full max-w-[430px] h-[330px] flex items-center justify-center">
            {/* Soft Rounded Lavender Blob Backdrop */}
            <div className="w-[260px] h-[250px] rounded-[42px] bg-[#EFEAFE]" />

            {/* Center Mascot Circle */}
            <div className="absolute w-28 h-28 rounded-full bg-white shadow-[0_14px_34px_rgba(108,71,255,0.16)] border-4 border-white flex items-center justify-center p-2 z-10">
              <Image
                src="/mascot-gajah.png"
                alt="Maskot Gajah SKETCHOO"
                width={96}
                height={76}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Orbiting Feature Circles */}
            <div className="absolute top-6 left-10 w-14 h-14 rounded-full bg-white p-1.5 shadow-md animate-float-slow transition-transform duration-300 hover:scale-110">
              <Image src="/image 2.png" alt="Sketch Challenge" width={48} height={48} className="w-full h-full object-contain rounded-full" />
            </div>
            <div className="absolute top-8 right-10 w-14 h-14 rounded-full bg-white p-1.5 shadow-md animate-float-alt transition-transform duration-300 hover:scale-110">
              <Image src="/image 2 (1).png" alt="Jelajah Cilik" width={48} height={48} className="w-full h-full object-contain rounded-full" />
            </div>
            <div className="absolute bottom-8 left-12 w-14 h-14 rounded-full bg-white p-1.5 shadow-md animate-float-alt transition-transform duration-300 hover:scale-110">
              <Image src="/Anak dan Gajah Menggambar Bersama 1.png" alt="Sketch To Story" width={48} height={48} className="w-full h-full object-contain rounded-full" />
            </div>
            <div className="absolute bottom-10 right-8 w-14 h-14 rounded-full bg-white p-1 shadow-md overflow-hidden animate-float-slow transition-transform duration-300 hover:scale-110">
              <Image src="/mewarnai.jpeg" alt="Mewarnai" width={48} height={48} className="w-full h-full object-cover rounded-full" />
            </div>

            {/* Speech Bubble Chips (Matching Dark Speech Bubbles in Video) */}
            <div className="absolute top-20 left-2 bg-[#181A2A] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md animate-float-slow z-20">
              Kucing! 🎨
            </div>
            <div className="absolute top-14 right-4 bg-[#6C47FF] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md animate-float-alt z-20">
              Jadi Fabel ✨
            </div>
            <div className="absolute bottom-20 right-2 bg-[#181A2A] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md animate-float-slow z-20">
              Kode Guru 🏫
            </div>
          </div>
          </ScrollParallax>
        </ScrollReveal>
      </div>
    </section>
  );
}
