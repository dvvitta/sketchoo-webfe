import Link from "next/link";
import { display } from "./fonts";

const TILES = [
  ["G", "#ff5d8a", "-rotate-6"],
  ["A", "#ffc22e", "rotate-3"],
  ["J", "#37a9ff", "-rotate-2"],
  ["A", "#1fc7a0", "rotate-6"],
  ["H", "#6c47ff", "-rotate-3"],
  ["7", "#ff9440", "rotate-2"],
];

const BENEFITS = [
  ["Motorik terlatih", "Anak lebih antusias memegang stylus dan menggambar bentuk sederhana karena hasilnya langsung berubah jadi cerita."],
  ["Literasi sejak dini", "Tiap sketsa dirangkai menjadi fabel pendek dengan pesan moral yang mudah dipahami."],
  ["Aman untuk kelas", "Ruang belajar bebas iklan yang bisa dipantau guru dari portal sekolah."],
  ["AI yang tidak macet", "Mengenali 10 objek favorit anak, dengan Gemini Vision sebagai cadangan untuk gambar lainnya."],
];

export default function School() {
  return (
    <section id="tentang" className="relative scroll-mt-10 bg-[#2b1a78] px-5 py-24 text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={`${display.className} text-[clamp(2.5rem,5.6vw,5.25rem)] font-bold leading-none tracking-[-0.02em]`}>
              Satu kode, sekelas langsung main.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-[#d9cfff] sm:text-xl">
              Anak masuk lewat kode kelas dari guru. Sekolah memantau
              perkembangan dan aktivitasnya lewat dashboard web.
            </p>
            <Link
              href="/auth/login"
              className="mt-8 inline-block rounded-full bg-[#ffc22e] px-7 py-4 font-semibold text-[#2b1a78] transition-colors hover:bg-white"
            >
              Masuk Portal Sekolah
            </Link>
          </div>

          <figure>
            <div aria-hidden="true" className="mx-auto grid max-w-[480px] grid-cols-3 gap-4 sm:gap-6">
              {TILES.map(([ch, color, tilt], i) => (
                <span
                  key={i}
                  style={{ background: color }}
                  className={`${display.className} ${tilt} ${color === "#6c47ff" ? "text-white" : "text-[#2b1a78]"} grid aspect-square place-items-center rounded-[28%] text-6xl font-bold shadow-[inset_0_-10px_0_rgba(29,17,69,0.22),inset_0_8px_10px_rgba(255,255,255,0.35)] transition-transform duration-300 hover:-translate-y-3 hover:rotate-0 sm:text-7xl`}
                >
                  {ch}
                </span>
              ))}
            </div>
            <figcaption className="mt-7 text-center text-[#d9cfff]">Contoh kode kelas: 6 karakter, dibagikan guru.</figcaption>
          </figure>
        </div>

        <dl className="mt-24 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-32">
          {BENEFITS.map(([title, desc]) => (
            <div key={title}>
              <dt className={`${display.className} text-2xl font-semibold text-[#ffc22e] sm:text-3xl`}>{title}</dt>
              <dd className="mt-2 max-w-[48ch] text-lg leading-relaxed text-[#e6dfff]">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
