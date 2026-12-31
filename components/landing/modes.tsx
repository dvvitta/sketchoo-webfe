import Image from "next/image";
import { display } from "./fonts";

const MODES = [
  {
    title: "Sketch Challenge",
    desc: "Tantangan menggambar seru untuk melatih motorik halus dan logika visual si kecil.",
    screen: "/screens/app_sketch_challenge.webp",
    prop: "/3d/challenge.webp",
    panel: "bg-[#6c47ff] text-white",
    size: [390, 844],
  },
  {
    title: "Jelajah Cilik",
    desc: "Petualangan mengenal huruf, hewan, dan benda sekitar lewat aktivitas interaktif.",
    screen: "/screens/app_kenali_huruf.webp",
    prop: "/3d/jelajah.webp",
    panel: "bg-[#7fcbff] text-[#2b1a78]",
    size: [640, 1422],
  },
  {
    title: "Sketch To Story",
    desc: "Setiap goresan sketsa dikenali AI dan disusun jadi kisah fabel penuh pesan moral.",
    screen: "/screens/app_sketch_to_story.webp",
    prop: "/3d/cerita.webp",
    panel: "bg-[#ff9dbb] text-[#2b1a78]",
    size: [390, 844],
  },
];

export default function Modes() {
  return (
    <section id="fitur" aria-label="Tiga mode belajar" className="bg-white">
      {MODES.map((m, i) => (
        <article
          key={m.title}
          className={`${m.panel} ${i ? "-mt-9 sm:-mt-14 lg:mt-0" : ""} relative overflow-hidden rounded-t-[36px] sm:rounded-t-[56px] lg:sticky lg:top-0 lg:h-[max(100vh,680px)]`}
        >
          <div className="mx-auto grid h-full max-w-[1280px] items-center gap-10 px-5 pt-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-20">
            <div>
              <h2 className={`${display.className} text-[clamp(2.6rem,6.6vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.02em]`}>
                {m.title}
              </h2>
              <p className="mt-6 max-w-[36ch] text-lg font-medium leading-relaxed sm:text-xl">{m.desc}</p>
            </div>
            <div className="relative flex justify-center self-end">
              <div className="relative h-[430px] w-[270px] overflow-hidden rounded-t-[44px] border-[10px] border-b-0 border-[#1d1145] bg-white sm:h-[520px] sm:w-[320px] lg:h-[min(74vh,640px)] lg:w-[340px]">
                <Image src={m.screen} alt={`Tampilan ${m.title} di aplikasi SKETCHOO`} width={m.size[0]} height={m.size[1]} className="h-auto w-full" />
              </div>
              <Image
                src={m.prop}
                alt=""
                width={800}
                height={800}
                className="landing-drift absolute bottom-6 left-0 w-[46%] max-w-[300px] sm:left-6 lg:-left-14 lg:w-[56%]"
              />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
