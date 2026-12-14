import Image from "next/image";
import Link from "next/link";
import AnimatedStat from "@/components/animatedStat";
import HeroShowcase from "@/components/heroShowcase";
import ScrollParallax from "@/components/scrollParallax";
import ScrollReveal from "@/components/scrollReveal";

const STATS = [
  { target: 10, suffix: "", label: "Objek Sketsa", sub: "Dikenali AI" },
  { target: 3, suffix: "", label: "Mode Belajar", sub: "Interaktif" },
  { target: 92, suffix: "%", label: "Akurasi Model", sub: "QuickDraw CNN" },
  { staticText: "Gratis", label: "Google Play", sub: "Ramah Anak" },
];

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="w-full bg-[radial-gradient(ellipse_at_top_left,_#EFEAFE_0%,_#F8F6FF_45%,_#FFFFFF_100%)] overflow-hidden"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Bold 3-Line Headline + Animated Brush Underline */}
          <div className="lg:col-span-7 space-y-5 text-left relative animate-fade-up">
            <div className="relative inline-block">
              {/* Animated Purple Doodle Flourish */}
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-10 w-14 h-12 text-[#6C47FF] animate-pop-doodle"
                viewBox="0 0 64 52"
                fill="none"
              >
                <path
                  d="M12 30 C16 14, 24 10, 26 24 M30 22 C36 8, 48 12, 42 26 M48 30 C56 26, 60 32, 52 38"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#181A2A] leading-[1.12] tracking-tight">
                Dari Goresan
                <br />
                Pensil Jadi
                <br />
                <span className="relative inline-block">
                  Cerita Seru!
                  {/* Animated Hand-drawn Amber Underline */}
                  <svg
                    aria-hidden="true"
                    className="absolute left-0 -bottom-2.5 w-full h-4 text-[#F59E0B]"
                    viewBox="0 0 260 16"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 10.5 C68 4.5, 165 4, 257 9.5"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      className="animate-draw-stroke"
                    />
                    <path
                      d="M24 13.5 C95 10, 185 10, 238 12.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.7"
                      className="animate-draw-stroke"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-md pt-1">
              Anak bebas menggambar di kanvas digital, lalu AI mengenali
              sketsanya dan menyulapnya menjadi kisah fabel interaktif.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="#eksplorasi"
                className="group inline-flex items-center justify-center gap-2 bg-[#181A2A] hover:bg-[#6C47FF] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] shadow-sm"
              >
                <span>Mulai Belajar</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>

              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Temukan di Google Play"
                className="inline-block transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              >
                <Image
                  src="/google-play-badge.png"
                  alt="Temukan di Google Play"
                  width={202}
                  height={78}
                  priority
                  className="h-12 sm:h-[52px] w-auto object-contain"
                />
              </a>
            </div>
          </div>

          {/* Right: Interactive 3D-Tilt Phone Mockup + Floating Clouds */}
          <div className="lg:col-span-5 relative flex justify-center">
            <svg
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-2 left-0 w-20 h-12 text-white drop-shadow-sm animate-float-slow"
              viewBox="0 0 100 56"
              fill="currentColor"
            >
              <path d="M24 44h52a14 14 0 002-27.8A20 20 0 0039 11a16 16 0 00-15 33z" />
            </svg>
            <svg
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-10 -right-2 w-20 h-12 text-white drop-shadow-sm animate-float-alt"
              viewBox="0 0 100 56"
              fill="currentColor"
            >
              <path d="M24 44h52a14 14 0 002-27.8A20 20 0 0039 11a16 16 0 00-15 33z" />
            </svg>
            <svg
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-14 right-2 w-14 h-10 text-[#6C47FF]/55 animate-float-slow"
              viewBox="0 0 64 48"
              fill="none"
            >
              <path
                d="M8 16 Q16 8 22 16 Q28 8 36 16 M38 30 Q44 24 49 30 Q54 24 60 30"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute -bottom-4 -left-4 w-56 h-20 text-[#6C47FF]/30"
              viewBox="0 0 240 90"
              fill="none"
            >
              <path
                d="M12 18 C6 66, 130 82, 224 42"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <div className="animate-hero-phone">
              <ScrollParallax speed={-0.06}>
                <HeroShowcase />
              </ScrollParallax>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width SKETCHOO Purple Highlights Bar */}
      <div className="w-full bg-[#6C47FF] text-white">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/25">
            {STATS.map((item, idx) => (
              <ScrollReveal key={item.label} delayMs={idx * 90}>
                <div className="flex items-center gap-3.5 lg:px-8 first:lg:pl-0 last:lg:pr-0">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight shrink-0">
                    <AnimatedStat
                      target={item.target}
                      suffix={item.suffix}
                      staticText={item.staticText}
                    />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs sm:text-sm font-bold text-white">
                      {item.label}
                    </p>
                    <p className="text-[11px] sm:text-xs text-purple-100/90 mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
