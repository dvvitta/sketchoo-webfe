const ring = (x: number, y: number, r: number) =>
  `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

const INK = "#2b1a78";
const PINK = "#ff5d8a";
const YELLOW = "#ffc22e";
const SKY = "#37a9ff";
const MINT = "#1fc7a0";
const ORANGE = "#ff9440";
const VIOLET = "#6c47ff";

export interface Sketch {
  id: string;
  name: string;
  title: string;
  excerpt: string;
  moral: string;
  strokes: { d: string; color: string }[];
}

export const CRAYONS = [
  { name: "Merah muda", color: PINK },
  { name: "Oranye", color: ORANGE },
  { name: "Kuning", color: YELLOW },
  { name: "Hijau", color: MINT },
  { name: "Biru", color: SKY },
  { name: "Ungu tua", color: INK },
];

export const SKETCHES: Sketch[] = [
  {
    id: "kucing",
    name: "Kucing",
    title: "Kiko si Kucing Penolong",
    excerpt: "Pagi itu Kiko mendengar suara cicitan kecil di balik semak taman dan membantu anak burung pulang.",
    moral: "Menolong sesama selalu membawa kebahagiaan.",
    strokes: [
      { d: "M52 62 C48 44 48 28 53 18 C66 22 78 31 86 40 C95 37 105 37 114 40 C122 31 134 22 147 18 C152 28 152 44 148 62 C162 94 148 142 100 142 C52 142 38 94 52 62", color: ORANGE },
      { d: ring(76, 84, 7), color: INK },
      { d: ring(124, 84, 7), color: INK },
      { d: ring(100, 100, 6), color: PINK },
      { d: "M86 110 Q93 120 100 110 Q107 120 114 110", color: INK },
      { d: "M60 102 L30 96", color: INK },
      { d: "M140 102 L170 96", color: INK },
      { d: "M60 113 L32 116", color: INK },
      { d: "M140 113 L168 116", color: INK },
    ],
  },
  {
    id: "ikan",
    name: "Ikan",
    title: "Nimo di Sungai Jernih",
    excerpt: "Nimo berenang lincah melewati batu sungai dan mengajak teman-temannya menjaga kebersihan air.",
    moral: "Menjaga kebersihan alam melindungi semua makhluk.",
    strokes: [
      { d: "M126 86 L172 46 C160 72 160 100 172 126 Z", color: YELLOW },
      { d: "M24 86 C46 34 112 34 140 86 C112 138 46 138 24 86", color: SKY },
      { d: ring(58, 76, 11), color: "#ffffff" },
      { d: ring(56, 77, 5), color: INK },
      { d: "M84 56 Q98 86 84 116", color: YELLOW },
      { d: "M104 62 Q114 86 104 110", color: YELLOW },
      { d: "M40 100 Q50 108 60 101", color: INK },
    ],
  },
  {
    id: "rumah",
    name: "Rumah",
    title: "Rumah Pelangi di Bukit",
    excerpt: "Di puncak bukit hijau berdiri rumah hangat tempat Bimo dan sahabatnya menggambar setiap sore.",
    moral: "Keluarga adalah tempat pulang paling nyaman.",
    strokes: [
      { d: "M50 78 L150 78 L150 148 L50 148 Z", color: YELLOW },
      { d: "M32 84 L100 24 L168 84 Z", color: PINK },
      { d: "M86 145 L86 108 Q100 94 114 108 L114 145 Z", color: VIOLET },
      { d: ring(100, 62, 10), color: "#ffffff" },
      { d: "M59 100 L76 100 L76 118 L59 118 Z", color: SKY },
      { d: "M124 100 L141 100 L141 118 L124 118 Z", color: SKY },
    ],
  },
  {
    id: "bunga",
    name: "Bunga",
    title: "Mawar dan Lebah Kecil",
    excerpt: "Bunga taman mekar ceria di pagi hari dan berbagi serbuk sari dengan lebah pekerja.",
    moral: "Saling membantu membuat pekerjaan terasa ringan.",
    strokes: [
      { d: "M100 90 Q94 124 100 158", color: MINT },
      { d: "M99 136 C108 112 132 108 142 114 C138 134 116 142 99 136", color: MINT },
      ...[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return { d: ring(Math.round(100 + Math.cos(a) * 25), Math.round(62 + Math.sin(a) * 25), 19), color: PINK };
      }),
      { d: ring(100, 62, 15), color: YELLOW },
    ],
  },
  {
    id: "kelinci",
    name: "Kelinci",
    title: "Lala Berbagi Wortel",
    excerpt: "Lala menemukan kebun wortel yang segar dan mengajak semua teman hutannya makan bersama.",
    moral: "Berbagi membuat persahabatan makin hangat.",
    strokes: [
      { d: "M84 74 C58 50 54 14 70 10 C88 10 96 46 96 72 Z", color: "#ffffff" },
      { d: "M116 74 C142 50 146 14 130 10 C112 10 104 46 104 72 Z", color: "#ffffff" },
      { d: "M100 60 C140 60 152 92 146 114 C140 142 116 150 100 150 C84 150 60 142 54 114 C48 92 60 60 100 60", color: "#ffffff" },
      { d: ring(80, 98, 6), color: INK },
      { d: ring(120, 98, 6), color: INK },
      { d: ring(100, 111, 6), color: PINK },
      { d: "M88 121 Q94 130 100 121 Q106 130 112 121", color: INK },
    ],
  },
  {
    id: "pohon",
    name: "Pohon",
    title: "Pohon Rindang Sahabat Hutan",
    excerpt: "Pohon jati muda rajin minum air hujan hingga tumbuh tinggi dan memberi tempat berteduh bagi burung.",
    moral: "Merawat tanaman berarti merawat masa depan.",
    strokes: [
      { d: "M86 156 L91 96 L109 96 L114 156 Z", color: "#b86a3c" },
      { d: "M62 112 C36 112 30 78 54 70 C50 42 78 26 98 38 C118 20 150 36 146 66 C172 74 166 112 138 112 C122 122 80 122 62 112", color: MINT },
      { d: ring(76, 82, 8), color: PINK },
      { d: ring(112, 64, 8), color: PINK },
      { d: ring(132, 92, 8), color: PINK },
    ],
  },
];
