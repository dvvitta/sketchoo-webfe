import { display } from "./fonts";

const FAQS = [
  ["Apa itu SKETCHOO?", "Aplikasi edukasi untuk anak usia dini. Anak menggambar di kanvas digital, AI mengenali gambarnya, lalu menyusunnya menjadi cerita fabel interaktif."],
  ["Bagaimana cara anak mulai bermain?", "Unduh SKETCHOO gratis dari Google Play Store, lalu masuk dengan akun yang sudah ada atau daftar menggunakan kode kelas dari guru."],
  ["Gambar apa saja yang dikenali AI?", "Sepuluh objek populer anak: kelinci, burung, wajah, mobil, pohon, rumah, kucing, anjing, bunga, dan ikan. Untuk gambar lain, Gemini Vision ikut membantu menebak."],
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white px-5 py-24 text-[#2b1a78] sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className={`${display.className} text-[clamp(2.4rem,4.6vw,4.25rem)] font-bold leading-none tracking-[-0.02em]`}>
            Ada yang mau ditanya?
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed">
            Kalau jawabannya belum ada di sini, kirim email ke{" "}
            <a href="mailto:info@sketchoo.com" className="font-semibold text-[#6c47ff] underline decoration-2 underline-offset-4 hover:text-[#2b1a78]">
              info@sketchoo.com
            </a>
            .
          </p>
        </div>
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group rounded-[28px] bg-[#efeaff] px-6 open:bg-[#ffe6a8] sm:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-lg font-semibold sm:text-xl [&::-webkit-details-marker]:hidden">
                {q}
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <p className="max-w-[60ch] pb-7 text-lg leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
