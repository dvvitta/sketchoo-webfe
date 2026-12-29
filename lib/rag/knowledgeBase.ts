export interface RagDocument {
  id: string;
  topic: string;
  audience: "all" | "admin-guru";
  keywords: string[];
  content: string;
  suggestions: string[];
}

export const SKETCHOO_RAG_DOCUMENTS: RagDocument[] = [
  {
    id: "admin-dashboard",
    topic: "Dashboard Admin Guru",
    audience: "admin-guru",
    keywords: [
      "dashboard",
      "progres",
      "statistik",
      "grafik",
      "materi populer",
      "aktivitas terbaru",
      "ranking",
      "pantau",
      "monitoring",
    ],
    content:
      "Di halaman Dashboard Admin Guru (/admin/dashboard), guru dapat memantau ringkasan statistik kelas, grafik perkembangan belajar siswa (ProgressChart), materi pembelajaran paling populer, daftar aktivitas bermain terbaru siswa, serta peringkat kelas (ClassRanking).",
    suggestions: [
      "Cara buat kode kelas siswa?",
      "Cara kelola data siswa?",
      "Apa saja fitur Sketchoo?",
    ],
  },
  {
    id: "admin-students",
    topic: "Kelola Siswa & Kode Kelas",
    audience: "admin-guru",
    keywords: [
      "siswa",
      "murid",
      "kelola siswa",
      "kode kelas",
      "kode pendaftaran",
      "daftar",
      "tambah siswa",
      "tabel siswa",
      "qr",
    ],
    content:
      "Pada menu Kelola Siswa (/admin/siswa), guru dapat melihat kartu Kode Kelas (ClassCodeCard) beserta QR code pendaftaran yang dipakai siswa saat login/daftar di aplikasi mobile SKETCHOO, melihat ringkasan kelas (ClassSummary), serta mengelola daftar akun siswa di StudentTable.",
    suggestions: [
      "Cara pantau progres anak?",
      "Cara siswa login di aplikasi?",
      "Info Dashboard Admin Guru",
    ],
  },
  {
    id: "admin-login",
    topic: "Akses & Login Admin Guru",
    audience: "admin-guru",
    keywords: [
      "login",
      "masuk",
      "logout",
      "keluar",
      "token",
      "akun guru",
      "superadmin",
      "admin",
      "akses",
    ],
    content:
      "Guru dan admin sekolah masuk melalui halaman /auth/login. Setelah berhasil login, sesi autentikasi disimpan di browser (auth_token) dan guru diarahkan ke /admin/dashboard. Jika token habis atau belum login, sistem otomatis mengarahkan kembali ke /auth/login. Tombol keluar tersedia di bagian bawah Sidebar.",
    suggestions: [
      "Cara buat kode kelas siswa?",
      "Cara pantau progres anak?",
      "Arsitektur sistem Sketchoo",
    ],
  },
  {
    id: "about",
    topic: "Tentang SKETCHOO!",
    audience: "all",
    keywords: [
      "apa itu sketchoo",
      "sketchoo",
      "tentang",
      "aplikasi",
      "pengertian",
      "fungsi",
      "manfaat",
    ],
    content:
      "SKETCHOO! adalah ruang bermain dan belajar interaktif berbasis AI untuk anak usia dini. Anak-anak bisa menggambar sketsa langsung di Digital Sketchpad, lalu gambarnya dikenali oleh Computer Vision dan diubah menjadi cerita fabel interaktif menggunakan NLP.",
    suggestions: [
      "Apa saja fitur Sketchoo?",
      "Cara siswa login di aplikasi?",
      "Arsitektur & Dataset AI",
    ],
  },
  {
    id: "features",
    topic: "3 Fitur Unggulan SKETCHOO!",
    audience: "all",
    keywords: [
      "fitur",
      "unggulan",
      "sketch challenge",
      "jelajah cilik",
      "sketch to story",
      "permainan",
      "game",
    ],
    content:
      "SKETCHOO! memiliki 3 fitur unggulan: (1) Sketch Challenge: tantangan menggambar seru untuk melatih motorik dan logika anak; (2) Jelajah Cilik: eksplorasi dunia belajar interaktif yang ramah anak; (3) Sketch To Story: setiap goresan gambar anak dikenali AI dan disulap menjadi kisah fabel petualangan.",
    suggestions: [
      "Cara siswa login di aplikasi?",
      "Dataset AI apa yang dipakai?",
    ],
  },
  {
    id: "howtoplay",
    topic: "Cara Bermain & Pendaftaran Siswa",
    audience: "all",
    keywords: [
      "cara main",
      "bermain",
      "unduh",
      "download",
      "play store",
      "kode guru",
      "mulai",
      "aplikasi mobile",
    ],
    content:
      "Cara bermain SKETCHOO! untuk siswa: (1) Unduh aplikasi SKETCHOO di Google Play Store secara gratis; (2) Login dengan akun yang sudah ada atau daftar baru menggunakan kode kelas dari guru; (3) Mulai menggambar, mewarnai, dan mengikuti petualangan belajar.",
    suggestions: [
      "Cara buat kode kelas siswa?",
      "Apa saja fitur Sketchoo?",
    ],
  },
  {
    id: "architecture",
    topic: "Arsitektur Teknologi SKETCHOO!",
    audience: "all",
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
    content:
      "Arsitektur SKETCHOO menggunakan Microservices / Multi-tier Architecture: Mobile App menggunakan Flutter (Dart) dengan Digital Sketchpad; Web Frontend (sketchoo-webfe) menggunakan Next.js 16 (App Router), React 19, Tailwind CSS v4, dan TypeScript; Backend API (SKETCHOO-Backend) menggunakan NestJS 11 + Supabase (Auth & PostgreSQL) + Swagger; dan ML Service (sketchoo_ml_fix) menggunakan FastAPI + TensorFlow Lite (sketchoo_model.tflite) dengan fallback ke Google Gemini Vision/Story jika objek belum dikenali (confidence < 0.4).",
    suggestions: [
      "Dataset AI apa yang dipakai?",
      "Cara pantau progres anak?",
    ],
  },
  {
    id: "dataset",
    topic: "Dataset & Model AI Pengenal Sketsa",
    audience: "all",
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
    content:
      "Model AI pengenal sketsa SKETCHOO dilatih menggunakan dataset Google Quick, Draw! (numpy_bitmap) dengan 10 kelas objek: kelinci (rabbit), burung (bird), wajah (face), mobil (car), pohon (tree), rumah (house), kucing (cat), anjing (dog), bunga (flower), dan ikan (fish). Total data 100.000 gambar grayscale 28x28 piksel (10.000 sampel per kelas, split 80% train / 10% val / 10% test) menggunakan Custom CNN 3 blok dengan akurasi test 92,30%.",
    suggestions: [
      "Arsitektur sistem Sketchoo",
      "Apa saja fitur Sketchoo?",
    ],
  },
];
