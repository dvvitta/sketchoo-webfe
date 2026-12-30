"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface UserDistributionCardProps {
  activeSchools?: number;
  activeMemberships?: number;
  activeSessions?: number;
}

export default function UserDistributionCard({
  activeSchools = 0,
  activeMemberships = 0,
  activeSessions = 0,
}: UserDistributionCardProps) {
  const total = Math.max(1, activeSchools + activeMemberships + activeSessions);
  const r = 46;
  const c = 2 * Math.PI * r;

  const membershipsLen = c * (activeMemberships / total);
  const schoolsLen = c * (activeSchools / total);
  const sessionsLen = c * (activeSessions / total);

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="w-5 h-5 rounded-full bg-[#6B4DF6] text-white flex items-center justify-center text-[10px] font-extrabold">
          ◔
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Ringkasan Entitas Aktif
        </h3>
      </div>

      <div className="flex items-center justify-between gap-4 my-auto">
        <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="transparent"
              stroke="#6B4DF6"
              strokeWidth="15"
              strokeDasharray={`${membershipsLen} ${c}`}
              strokeDashoffset={0}
            />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="transparent"
              stroke="#FBBF24"
              strokeWidth="15"
              strokeDasharray={`${schoolsLen} ${c}`}
              strokeDashoffset={-membershipsLen}
            />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="transparent"
              stroke="#7DD3FC"
              strokeWidth="15"
              strokeDasharray={`${sessionsLen} ${c}`}
              strokeDashoffset={-(membershipsLen + schoolsLen)}
            />
          </svg>
          <span className="absolute text-sm font-extrabold text-[#1E1B4B]">
            {activeSchools + activeMemberships + activeSessions}
          </span>
        </div>

        <div className="space-y-2.5 flex-1">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 font-semibold text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6B4DF6]" />
              Admin / Guru
            </span>
            <span className="font-extrabold text-[#1E1B4B]">{activeMemberships}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 font-semibold text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
              Sekolah Aktif
            </span>
            <span className="font-extrabold text-[#1E1B4B]">{activeSchools}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 font-semibold text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7DD3FC]" />
              Sesi Aktif
            </span>
            <span className="font-extrabold text-[#1E1B4B]">{activeSessions}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
