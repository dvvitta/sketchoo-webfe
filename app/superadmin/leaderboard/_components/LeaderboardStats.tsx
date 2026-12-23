"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function LeaderboardStats({
  totalPoints = "0",
  totalParticipants = "0",
  avgPoints = "0",
  todayActivity = "0",
}: {
  totalPoints?: string;
  totalParticipants?: string;
  avgPoints?: string;
  todayActivity?: string;
}) {
  const miniStats = [
    {
      id: "total-points",
      label: "Total Poin",
      value: totalPoints,
      growth: "Live",
      bg: "bg-[#FEF9C3]/80 border-[#FDE68A]/70",
      icon: (
        <svg className="w-7 h-7 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ),
    },
    {
      id: "total-participants",
      label: "Total Peserta",
      value: totalParticipants,
      growth: "Live",
      bg: "bg-[#EDE9FE]/80 border-[#DDD6FE]/70",
      icon: (
        <svg className="w-7 h-7 text-[#6D28D9]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      ),
    },
    {
      id: "avg-points",
      label: "Rata-rata Poin",
      value: avgPoints,
      growth: "Live",
      bg: "bg-[#FEF3C7]/70 border-[#FDE68A]/70",
      icon: (
        <svg className="w-7 h-7 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z" />
        </svg>
      ),
    },
    {
      id: "today-activity",
      label: "Aktivitas Hari Ini",
      value: todayActivity,
      growth: "Live",
      bg: "bg-[#E0E7FF]/80 border-[#C7D2FE]/70",
      icon: (
        <svg className="w-7 h-7 text-[#4F46E5]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className={`bg-white rounded-3xl p-5 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B] mb-3.5">
        Statistik Leaderboard
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
        {miniStats.map((item) => (
          <div
            key={item.id}
            className={`${item.bg} border rounded-2xl p-3.5 flex items-center gap-3 transition-transform hover:-translate-y-0.5`}
          >
            <div className="shrink-0">{item.icon}</div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-500 truncate">
                {item.label}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-[#1E1B4B] leading-snug">
                {item.value}
              </p>
              <p className="text-[10px] font-extrabold text-emerald-600">
                ↑ {item.growth}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}