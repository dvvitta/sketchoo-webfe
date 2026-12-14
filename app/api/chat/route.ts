import { NextRequest, NextResponse } from "next/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  answer: string;
  suggestions?: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "about",
    keywords: [
      "apa itu sketchoo",
      "sketchoo",
      "tentang",
      "aplikasi",
      "pengertian",
      "fungsi",
      "manfaat",
    ],
    answer:
      "SKETCHOO! adalah ruang bermain dan belajar interaktif berbasis AI untuk anak usia dini. Anak-anak bisa menggambar sketsa langsung di Digital Sketchpad, lalu gambarnya dikenali oleh Computer Vision dan diubah menjadi cerita fabel interaktif menggunakan NLP!",
    suggestions: [
      "Fitur unggulannya apa?",
      "Cara mainnya gimana?",
      "Arsitektur & Dataset AI",
    ],
  },
  {
    id: "features",
    keywords: [
      "fitur",
      "unggulan",
      "sketch challenge",
      "jelajah cilik",
      "sketch to story",
      "permainan",
      "game",
    ],
    answer:
      "SKETCHOO! punya 3 fitur unggulan:\n1. **Sketch Challenge** – Tantangan menggambar seru untuk melatih motorik dan logika.\n2. **Jelajah Cilik** – Eksplorasi dunia belajar interaktif yang ramah anak.\n3. **Sketch To Story** – Setiap goresan gambar anak dikenali AI dan disulap menjadi kisah fabel petualangan!",
    suggestions: ["Cara mainnya gimana?", "Dataset AI apa yang dipakai?"],
  },
  {
    id: "howtoplay",
    keywords: [
      "cara main",
      "bermain",
      "daftar",
      "login",
      "unduh",
      "download",
      "play store",
      "kode guru",
      "mulai",
    ],
    answer:
      "Cara mainnya gampang banget! Ikuti 3 langkah ini:\n1. **Unduh Aplikasi** – Install SKETCHOO dari Google Play Store secara gratis.\n2. **Login atau Daftar** – Masuk dengan akun yang ada atau daftar baru menggunakan kode kelas dari gurumu.\n3. **Main Permainannya** – Mulai menggambar, mewarnai, dan ikuti petualangan seru di dalam game!",
    suggestions: ["Fitur unggulannya apa?", "Info untuk guru / admin"],
  },
  {
    id: "architecture",
    keywords: [
      "arsitektur",
      "tech stack",
      "teknologi",
      "backend",
      "frontend",
      "flutter",
      "nextjs",
      "nestjs",
      "supabase",
      "fastapi",
      "sistem",
    ],
    answer:
      "Arsitektur SKETCHOO menggunakan **Microservices / Multi-tier Architecture**:\n• **Mobile App**: Flutter (Dart) dengan Digital Sketchpad.\n• **Web Frontend (`sketchoo-webfe`)**: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.\n• **Backend API (`SKETCHOO-Backend`)**: NestJS 11 + Supabase (Auth & PostgreSQL) + Swagger.\n• **ML Service (`sketchoo_ml_fix`)**: FastAPI + TensorFlow Lite (`sketchoo_model.tflite`) untuk klasifikasi sketsa, dengan fallback ke **Google Gemini Vision/Story** jika objek belum dikenali.",
    suggestions: ["Dataset AI apa yang dipakai?", "Model CNN-nya seperti apa?"],
  },
  {
    id: "dataset",
    keywords: [
      "dataset",
      "quickdraw",
      "data",
      "kelas",
      "label",
      "training",
      "akurasi",
      "model",
      "cnn",
      "tflite",
    ],
    answer:
      "Model AI SKETCHOO dilatih menggunakan dataset **Google Quick, Draw! (`numpy_bitmap`)**:\n• **10 Kelas Objek**: kelinci (*rabbit*), burung (*bird*), wajah (*face*), mobil (*car*), pohon (*tree*), rumah (*house*), kucing (*cat*), anjing (*dog*), bunga (*flower*), dan ikan (*fish*).\n• **Ukuran Data**: 10.000 sampel per kelas (total **100.000 gambar** grayscale 28×28 piksel, split 80% train / 10% val / 10% test).\n• **Arsitektur Model**: Custom CNN 3 blok (32→64→128 filter + BatchNorm + MaxPool + Dropout + GlobalAveragePooling2D) diekspor ke `.keras` dan `.tflite` dengan **akurasi test 92,30%**!",
    suggestions: ["Arsitektur sistemnya apa?", "Apa itu Sketch To Story?"],
  },
  {
    id: "teacher",
    keywords: [
      "guru",
      "sekolah",
      "admin",
      "superadmin",
      "siswa",
      "dashboard",
      "kelola",
      "akun",
    ],
    answer:
      "Untuk guru dan pihak sekolah, `sketchoo-webfe` menyediakan **Dashboard Admin & Superadmin** (`/auth/login`) untuk mengelola data sekolah, akun siswa, serta kode pendaftaran kelas yang dipakai anak saat login di aplikasi mobile.",
    suggestions: ["Cara mainnya gimana?", "Arsitektur sistemnya apa?"],
  },
  {
    id: "greeting",
    keywords: ["halo", "hai", "hi", "hello", "pagi", "siang", "sore", "malam", "assalamualaikum"],
    answer:
      "Halo! Selamat datang di **SKETCHOO!** 🎨✨ Aku asisten virtual Sketchoo. Kamu mau tanya soal cara main, fitur unggulan, dashboard guru, atau teknologi AI & dataset yang kami pakai?",
    suggestions: [
      "Apa itu Sketchoo?",
      "Fitur unggulannya apa?",
      "Cara mainnya gimana?",
      "Arsitektur & Dataset AI",
    ],
  },
];

function findBestMatch(query: string): KnowledgeEntry {
  const normalized = query.toLowerCase().trim();
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        // Longer keyword matches get higher weight
        score += kw.split(" ").length * 2 + 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return bestEntry;
  }

  return {
    id: "fallback",
    keywords: [],
    answer:
      "Maaf, aku belum menangkap maksud pertanyaanmu 😅. Kamu bisa tanyakan tentang **pengertian Sketchoo**, **fitur unggulan**, **cara bermain**, **dashboard guru/admin**, atau **arsitektur & dataset AI** yang digunakan!",
    suggestions: [
      "Apa itu Sketchoo?",
      "Fitur unggulannya apa?",
      "Cara mainnya gimana?",
      "Arsitektur & Dataset AI",
    ],
  };
}

const SYSTEM_PROMPT = `Kamu adalah Sketchoo Assistant, asisten virtual ramah dan ceria untuk SKETCHOO!, aplikasi edukasi menggambar anak usia dini berbasis AI.
Jawab singkat, jelas, ramah, dan akurat dalam Bahasa Indonesia.

Fakta resmi SKETCHOO:
- Pengertian: Aplikasi mobile Flutter untuk anak usia dini yang menggabungkan Digital Sketchpad dengan Computer Vision dan NLP untuk mengubah sketsa anak menjadi cerita fabel interaktif.
- 3 Fitur Unggulan: Sketch Challenge, Jelajah Cilik, dan Sketch To Story.
- Cara Bermain: (1) Unduh aplikasi SKETCHOO di Google Play Store, (2) Login atau daftar baru menggunakan kode kelas dari guru, (3) Mulai menggambar, mewarnai, dan bermain.
- Web Frontend (sketchoo-webfe): Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Menyediakan landing page publik dan Dashboard Admin/Superadmin sekolah (/auth/login).
- Backend (SKETCHOO-Backend): NestJS 11 + Supabase (Auth & PostgreSQL) + Swagger.
- ML Service (sketchoo_ml_fix): FastAPI + TensorFlow Lite (sketchoo_model.tflite), dengan fallback ke Google Gemini Vision/Story jika objek tidak dikenali (confidence < 0.4).
- Dataset & Model AI: Google Quick, Draw! (numpy_bitmap) dengan 10 kelas (rabbit/kelinci, bird/burung, face/wajah ceria, car/mobil, tree/pohon, house/rumah, cat/kucing, dog/anjing, flower/bunga, fish/ikan). 10.000 sampel per kelas (total 100.000 gambar grayscale 28x28; split 80% train, 10% val, 10% test). Model Custom CNN 3 blok (32->64->128 filter) dengan akurasi test 92,30%.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user")?.content;

    if (!lastUserMessage || typeof lastUserMessage !== "string") {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    // Hit ke 9router (OpenAI-compatible endpoint)
    const nineRouterBase = (
      process.env.NINE_ROUTER_BASE_URL || "http://localhost:20128/v1"
    ).replace(/\/+$/, "");
    const nineRouterModel =
      process.env.NINE_ROUTER_MODEL || "COMBO-CAPSTONE";
    const nineRouterKey = process.env.NINE_ROUTER_API_KEY;

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (nineRouterKey) {
        headers.Authorization = `Bearer ${nineRouterKey}`;
      }

      const routerRes = await fetch(`${nineRouterBase}/chat/completions`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: nineRouterModel,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-10).map((m) => ({
              role: m.role,
              content: m.content,
            })),
          ],
          temperature: 0.7,
        }),
      });

      if (routerRes.ok) {
        const routerData = await routerRes.json();
        const aiText = routerData?.choices?.[0]?.message?.content;
        if (typeof aiText === "string" && aiText.trim()) {
          return NextResponse.json({
            reply: aiText.trim(),
            suggestions: [
              "Fitur unggulannya apa?",
              "Cara mainnya gimana?",
              "Arsitektur & Dataset AI",
            ],
            source: "9router",
            model: nineRouterModel,
          });
        }
      }
    } catch {
      // Fallback ke knowledge base lokal jika 9router sedang offline
    }

    const match = findBestMatch(lastUserMessage);
    return NextResponse.json({
      reply: match.answer,
      suggestions: match.suggestions ?? [],
      source: "knowledge-base",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses pesan chatbot." },
      { status: 500 }
    );
  }
}
