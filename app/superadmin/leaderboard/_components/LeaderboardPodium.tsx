"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface PodiumParticipant {
  rank: 1 | 2 | 3;
  name: string;
  points: string;
  avatarBg: string;
  avatarText: string;
}

const defaultPodium: PodiumParticipant[] = [
  {
    rank: 2,
    name: "Siti Aisyah",
    points: "11.780",
    avatarBg: "bg-rose-100",
    avatarText: "text-rose-800",
  },
  {
    rank: 1,
    name: "Andi Pratama",
    points: "12.530",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-900",
  },
  {
    rank: 3,
    name: "Budi Santoso",
    points: "10.920",
    avatarBg: "bg-sky-100",
    avatarText: "text-sky-800",
  },
];

export default function LeaderboardPodium({
  items = defaultPodium,
}: {
  items?: PodiumParticipant[];
}) {
  const rank2 = items.find((i) => i.rank === 2) ?? defaultPodium[0];
  const rank1 = items.find((i) => i.rank === 1) ?? defaultPodium[1];
  const rank3 = items.find((i) => i.rank === 3) ?? defaultPodium[2];

  return (
    <div
      className={`bg-gradient-to-br from-[#F3E8FF] via-[#FAF5FF] to-[#E0F2FE] rounded-3xl p-5 sm:p-6 border border-[#E9D5FF]/70 shadow-2xs relative overflow-hidden flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header Podium */}
      <div className="flex items-start gap-2.5 z-10">
        <span className="text-amber-500 mt-0.5 shrink-0">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
          </svg>
        </span>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#1E1B4B] leading-tight">
            Leaderboard Keseluruhan
          </h2>
          <p className="text-xs font-medium text-slate-500 mt-0.5">
            Peringkat tertinggi di aplikasi SKETCHOO
          </p>
        </div>
      </div>

      {/* Podium 3 Besar */}
      <div className="grid grid-cols-3 items-end gap-2 sm:gap-4 pt-6 z-10">
        {/* Juara 2 (Kiri) */}
        <div className="flex flex-col items-center">
          <div className="relative mb-2">
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${rank2.avatarBg} ${rank2.avatarText} flex items-center justify-center font-extrabold text-sm sm:text-base ring-2 ring-white shadow-sm`}
            >
              {rank2.name.charAt(0)}
            </div>
            <span className=" -top-2 left-1/2 -translate-x-1/2 absolute w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-extrabold flex items-center justify-center shadow-2xs ring-2 ring-white">
              2
            </span>
          </div>
          <div className="w-full bg-gradient-to-b from-[#DBEAFE] to-[#BFDBFE]/80 rounded-t-2xl py-3 px-2 text-center border-t border-white/80">
            <p className="text-xs font-extrabold text-[#1E1B4B] truncate">
              {rank2.name}
            </p>
            <p className="text-[11px] font-extrabold text-[#4F46E5] mt-0.5 flex items-center justify-center gap-1">
              <span className="text-amber-500">★</span>
              <span>{rank2.points}</span>
            </p>
          </div>
        </div>

        {/* Juara 1 (Tengah) */}
        <div className="flex flex-col items-center">
          <div className="relative mb-2">
            <div
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full ${rank1.avatarBg} ${rank1.avatarText} flex items-center justify-center font-extrabold text-base sm:text-lg ring-2 ring-amber-300 shadow-md`}
            >
              {rank1.name.charAt(0)}
            </div>
            <span className="-top-2.5 left-1/2 -translate-x-1/2 absolute w-6 h-6 rounded-full bg-amber-400 text-amber-950 text-xs font-extrabold flex items-center justify-center shadow-xs ring-2 ring-white">
              1
            </span>
          </div>
          <div className="w-full bg-gradient-to-b from-[#FDE68A] to-[#FCD34D] rounded-t-2xl py-4 px-2 text-center shadow-xs border-t border-white">
            <p className="text-xs sm:text-sm font-extrabold text-[#1E1B4B] truncate">
              {rank1.name}
            </p>
            <p className="text-xs font-extrabold text-amber-800 mt-0.5 flex items-center justify-center gap-1">
              <span className="text-amber-600">★</span>
              <span>{rank1.points}</span>
            </p>
          </div>
        </div>

        {/* Juara 3 (Kanan) */}
        <div className="flex flex-col items-center">
          <div className="relative mb-2">
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${rank3.avatarBg} ${rank3.avatarText} flex items-center justify-center font-extrabold text-sm sm:text-base ring-2 ring-white shadow-sm`}
            >
              {rank3.name.charAt(0)}
            </div>
            <span className="-top-2 left-1/2 -translate-x-1/2 absolute w-5 h-5 rounded-full bg-orange-200 text-orange-800 text-[10px] font-extrabold flex items-center justify-center shadow-2xs ring-2 ring-white">
              3
            </span>
          </div>
          <div className="w-full bg-gradient-to-b from-[#FFEDD5] to-[#FED7AA]/80 rounded-t-2xl py-2.5 px-2 text-center border-t border-white/80">
            <p className="text-xs font-extrabold text-[#1E1B4B] truncate">
              {rank3.name}
            </p>
            <p className="text-[11px] font-extrabold text-orange-700 mt-0.5 flex items-center justify-center gap-1">
              <span className="text-amber-500">★</span>
              <span>{rank3.points}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}