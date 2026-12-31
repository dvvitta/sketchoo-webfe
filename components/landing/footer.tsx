import Image from "next/image";
import Link from "next/link";
import { display } from "./fonts";

const LINKS = [
  ["#eksplorasi", "Coba Gambar"],
  ["#fitur", "Fitur"],
  ["#tentang", "Untuk Sekolah"],
  ["#faq", "FAQ"],
  ["/auth/login", "Portal Sekolah"],
  ["mailto:info@sketchoo.com", "info@sketchoo.com"],
];

export default function LandingFooter() {
  return (
    <footer className="overflow-hidden font-sans rounded-t-[36px] bg-[#ffc22e] text-[#2b1a78] sm:rounded-t-[56px]">
      <div className="mx-auto grid max-w-[1280px] items-end gap-6 px-5 pt-20 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:pt-28">
        <div className="lg:pb-28">
          <h2 className={`${display.className} text-[clamp(2.75rem,7vw,6.75rem)] font-bold leading-[0.96] tracking-[-0.02em]`}>
            Ambil pensilmu, yuk!
          </h2>
          <p className="mt-6 max-w-[36ch] text-lg font-medium leading-relaxed sm:text-xl">
            Unduh SKETCHOO gratis dan lihat gambar pertama si kecil berubah jadi cerita.
          </p>
          <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="mt-7 inline-block transition-transform hover:-rotate-2">
            <Image src="/google-play-badge.png" alt="Temukan di Google Play" width={646} height={250} className="h-16 w-auto" />
          </a>
        </div>
        <Image src="/3d/gajah-lambai.webp" alt="Maskot gajah SKETCHOO melambaikan tangan" width={800} height={750} className="mx-auto -mb-6 w-[min(86%,380px)] lg:-mb-10 lg:w-full lg:max-w-[540px]" />
      </div>
      <div className="relative bg-[#2b1a78] px-5 py-8 text-[#e6dfff] sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Navigasi kaki halaman" className="flex flex-wrap gap-x-6 gap-y-1 font-medium">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="py-2 hover:text-[#ffc22e]">{label}</Link>
            ))}
          </nav>
          <p className="text-sm">&copy; 2026 SKETCHOO</p>
        </div>
      </div>
    </footer>
  );
}
