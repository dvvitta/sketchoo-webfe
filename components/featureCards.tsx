import Image from "next/image";
import ScrollReveal from "@/components/scrollReveal";

const FEATURES = [
  {
    title: "Sketch Challenge",
    desc: "Tantangan menggambar seru untuk melatih motorik halus dan logika visual si kecil.",
    imgSrc: "/image 2.png",
    alt: "Ilustrasi Sketch Challenge",
    accentBg: "bg-[#EFEAFE]",
  },
  {
    title: "Jelajah Cilik",
    desc: "Petualangan mengenal huruf, hewan, dan benda sekitar lewat aktivitas interaktif.",
    imgSrc: "/image 2 (1).png",
    alt: "Ilustrasi Jelajah Cilik",
    accentBg: "bg-[#E6F2FF]",
  },
  {
    title: "Sketch To Story",
    desc: "Setiap goresan sketsa dikenali AI dan disusun jadi kisah fabel penuh pesan moral.",
    imgSrc: "/Anak dan Gajah Menggambar Bersama 1.png",
    alt: "Ilustrasi Sketch To Story",
    accentBg: "bg-[#FEF6DC]",
  },
];

export default function FeatureCards() {
  return (
    <section
      id="fitur"
      className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        <ScrollReveal variant="left" className="lg:col-span-3 space-y-3 relative">
          <svg
            aria-hidden="true"
            className="w-8 h-8 text-[#6C47FF] -ml-1"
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
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181A2A] leading-tight tracking-tight">
            Belajar Seru Lewat Gambar!
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Tiga mode utama yang menemani anak berkarya, mengeksplorasi, dan
            membaca cerita.
          </p>
        </ScrollReveal>

        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((item, idx) => (
            <ScrollReveal key={item.title} variant="scale" delayMs={idx * 120}>
              <article className="space-y-4 group cursor-default">
                <div
                  className={`w-16 h-16 rounded-2xl ${item.accentBg} p-2 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:-rotate-3 group-hover:scale-105 group-hover:shadow-md`}
                >
                  <Image
                    src={item.imgSrc}
                    alt={item.alt}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-extrabold text-[#181A2A] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
