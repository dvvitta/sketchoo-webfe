import Image from "next/image";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section
      id="unduh"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20"
    >
      <div className="rounded-3xl bg-[#181A2A] text-white px-6 sm:px-12 py-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Siap menemani si kecil berkarya hari ini?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Unduh SKETCHOO di Google Play Store atau masuk ke portal sekolah
            untuk mengelola kelas dan siswa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Temukan di Google Play"
            className="inline-block transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Image
              src="/google-play-badge.png"
              alt="Temukan di Google Play"
              width={202}
              height={78}
              className="h-13 sm:h-14 w-auto object-contain"
            />
          </a>

          <Link
            href="/auth/login"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/25 hover:bg-white/10 text-sm font-bold text-white transition-colors"
          >
            Portal Sekolah
          </Link>
        </div>
      </div>
    </section>
  );
}
