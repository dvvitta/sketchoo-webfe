"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function UserDistributionCard() {
  // Circumference untuk r = 46 -> 2 * pi * 46 ≈ 289.03
  const r = 46;
  const c = 2 * Math.PI * r;

  const siswaLen = c * 0.715;
  const guruLen = c * 0.124;
  const lainnyaLen = c * 0.161;

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="w-5 h-5 rounded-full bg-[#6B4DF6] text-white flex items-center justify-center text-[10px] font-extrabold">
          ◔
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Distribusi Pengguna
        </h3>
      </div>

      {/* Donut + Legend */}
      <div className="flex items-center justify-between gap-4 my-auto">
        <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            {/* Siswa (Ungu) */}
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="transparent"
              stroke="#6B4DF6"
              strokeWidth="15"
              strokeDasharray={`${siswaLen} ${c}`}
              strokeDashoffset={0}
            />
            {/* Guru (Kuning) */}
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="transparent"
              stroke="#FBBF24"
              strokeWidth="15"
              strokeDasharray={`${guruLen} ${c}`}
              strokeDashoffset={-siswaLen}
            />
            {/* Lainnya (Biru Muda) */}
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="transparent"
              stroke="#7DD3FC"
              strokeWidth="15"
              strokeDasharray={`${lainnyaLen} ${c}`}
              strokeDashoffset={-(siswaLen + guruLen)}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-base font-extrabold text-[#1E1B4B] leading-none">
              100%
            </span>
            <span className="text-[10px] font-semibold text-slate-400 mt-1">
              Total User
            </span>
          </div>
        </div>

        {/* Rincian Angka */}
        <div className="space-y-3 text-xs flex-1">
          <div>
            <div className="flex items-center gap-1.5 font-bold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6B4DF6] shrink-0" />
              <span>Siswa</span>
            </div>
            <p className="text-sm font-extrabold text-[#1E1B4B] pl-4">
              71.5%
            </p>
            <p className="text-[11px] font-medium text-slate-400 pl-4">
              (18.430)
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-bold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
              <span>Guru</span>
            </div>
            <p className="text-sm font-extrabold text-[#1E1B4B] pl-4">
              12.4%
            </p>
            <p className="text-[11px] font-medium text-slate-400 pl-4">
              (3.210)
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-bold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-300 shrink-0" />
              <span>Lainnya</span>
            </div>
            <p className="text-sm font-extrabold text-[#1E1B4B] pl-4">
              16.1%
            </p>
            <p className="text-[11px] font-medium text-slate-400 pl-4">
              (4.140)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}