"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function LatestAnnouncements() {
  const announcements = [
    {
      title: "Maintenance Sistem",
      desc: "Aplikasi akan mengalami pemeliharaan pada 30 Apr 2025...",
      date: "28 Apr 2025",
      bg: "bg-[#E0E7FF]",
      color: "text-[#4F46E5]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
        </svg>
      ),
    },
    {
      title: "Update Fitur Baru",
      desc: "Kini tersedia fitur Leaderboard untuk semua pengguna!",
      date: "25 Apr 2025",
      bg: "bg-[#CCFBF1]",
      color: "text-[#0D9488]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
        </svg>
      ),
    },
    {
      title: "Tips Penggunaan",
      desc: "Ajak siswa untuk rutin menyelesaikan misi harian ya!",
      date: "20 Apr 2025",
      bg: "bg-[#FEF3C7]",
      color: "text-[#D97706]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[#6B4DF6]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1l5 3V6L5 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z" />
            </svg>
          </span>
          <h3 className="font-extrabold text-base text-[#1E1B4B]">
            Pengumuman Terbaru
          </h3>
        </div>

        <Link
          href="/superadmin/announcements"
          className="text-xs font-bold text-[#6B4DF6] hover:underline flex items-center gap-1"
        >
          <span>Lihat Semua</span>
          <span>→</span>
        </Link>
      </div>

      {/* Daftar Pengumuman */}
      <div className="space-y-3">
        {announcements.map((item) => (
          <div
            key={item.title}
            className="flex items-start justify-between gap-3 p-2.5 rounded-2xl hover:bg-[#FAF9FF] transition-colors"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div
                className={`w-8 h-8 rounded-xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 mt-0.5`}
              >
                {item.icon}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-extrabold text-slate-800 truncate">
                  {item.title}
                </h4>
                <p className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>

            <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
              {item.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}