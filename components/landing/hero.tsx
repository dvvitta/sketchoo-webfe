import Image from "next/image";
import Link from "next/link";
import HeroScene from "./heroScene";
import { display } from "./fonts";

export default function Hero() {
  return (
    <section id="beranda" className="relative isolate flex min-h-[max(100svh,680px)] flex-col overflow-hidden bg-[#ffc22e] text-[#2b1a78]">
      <HeroScene />
      <div className="pointer-events-none relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 pb-10 pt-28 sm:px-8 lg:justify-center lg:pt-24">
        <h1 className={`${display.className} text-[clamp(2.75rem,7.3vw,7.25rem)] font-bold leading-[0.98] tracking-[-0.02em]`}>
          Dari goresan
          <br />
          pensil jadi
          <br />
          <span className="text-white [paint-order:stroke_fill] [-webkit-text-stroke:0.13em_#6c47ff]">cerita seru!</span>
        </h1>
        <p className="mt-5 max-w-[34ch] text-[17px] font-medium leading-relaxed sm:mt-7 sm:max-w-[40ch] sm:text-xl lg:max-w-[30ch] xl:max-w-[40ch]">
          Anak bebas menggambar, AI mengenali sketsanya, lalu mengubahnya jadi
          kisah fabel interaktif.
        </p>
        <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
          <Link
            href="#eksplorasi"
            className="rounded-full bg-[#2b1a78] px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-[#6c47ff]"
          >
            Coba gambar
          </Link>
          <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="transition-transform hover:-rotate-2">
            <Image src="/google-play-badge.png" alt="Temukan di Google Play" width={646} height={250} preload className="h-[56px] w-auto" />
          </a>
        </div>
      </div>
    </section>
  );
}
