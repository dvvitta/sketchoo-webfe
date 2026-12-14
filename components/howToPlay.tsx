import Image from "next/image";

const STEPS = [
  {
    number: "01",
    title: "Unduh Aplikasi",
    desc: "Install SKETCHOO gratis dari Google Play Store di ponsel atau tablet.",
    imagePath: "/unduh.jpeg",
  },
  {
    number: "02",
    title: "Login dengan Kode Guru",
    desc: "Masuk memakai akun yang ada atau daftar cepat menggunakan kode kelas dari guru.",
    imagePath: "/login.jpeg",
  },
  {
    number: "03",
    title: "Gambar & Baca Cerita",
    desc: "Coret di Digital Sketchpad, ikuti tantangan, dan baca kisah fabel dari gambarmu.",
    imagePath: "/mewarnai.jpeg",
  },
];

export default function HowToPlay() {
  return (
    <section
      id="cara-main"
      className="w-full bg-[#F7FAFF] border-y border-slate-200/70 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-12 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#181A2A] tracking-tight">
            Cara Mainnya Gampang!
          </h2>
          <p className="text-sm sm:text-base text-slate-500">
            Cukup tiga langkah singkat untuk mulai berpetualang bersama si kecil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-[0_10px_30px_rgba(24,26,42,0.03)] flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold tracking-widest text-[#284BF0] bg-[#EEF3FF] px-3 py-1 rounded-full">
                  LANGKAH {step.number}
                </span>
              </div>

              <div className="w-full h-44 sm:h-48 rounded-2xl bg-[#F4F8FF] overflow-hidden relative border border-slate-100 mb-5">
                <Image
                  src={step.imagePath}
                  alt={step.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <h3 className="text-lg font-extrabold text-[#181A2A] mb-1.5">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
