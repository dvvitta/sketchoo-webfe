"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { DashboardData, StudentItem } from "@/services/siswa.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

interface ProgressChartProps {
  dashboard?: DashboardData | null;
  students?: StudentItem[];
  isLoading?: boolean;
}

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const;

function getDayIndex(isoDate: string | null): number | null {
  if (!isoDate) return null;
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return null;
  // JS getDay(): 0 = Sun, 1 = Mon ... 6 = Sat -> convert to 0 = Sen ... 6 = Min
  const jsDay = d.getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

export default function ProgressChart({
  dashboard,
  students = [],
  isLoading = false,
}: ProgressChartProps) {
  const activeStudents =
    dashboard?.active_students ??
    students.filter((s) => s.is_active).length ??
    0;

  const totalStudents = students.length || activeStudents;
  const progressPercent =
    totalStudents > 0
      ? Math.min(100, Math.round((activeStudents / totalStudents) * 100))
      : 0;

  const sessions = dashboard?.recent_sessions ?? [];
  const countsByDay = new Array<number>(7).fill(0);
  sessions.forEach((sess) => {
    const idx = getDayIndex(sess.started_at);
    if (idx !== null) countsByDay[idx] += 1;
  });

  const maxCount = Math.max(1, ...countsByDay);
  const hasSessionData = sessions.length > 0;

  return (
    <div
      className={`bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-sm ${jakarta.className}`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-[#6342E8]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 19h4v-7H4v7zm6 0h4v-12h-4v12zm6 0h4v-4h-4v4z" />
            </svg>
          </span>
          <h3 className="font-extrabold text-base text-slate-800">
            Aktivitas Mingguan Kelas
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200">
          <span>
            {isLoading
              ? "Memuat..."
              : `${activeStudents} Siswa Aktif (${progressPercent}%)`}
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="h-52 rounded-2xl bg-slate-100 animate-pulse" />
      ) : !hasSessionData ? (
        <div className="h-52 rounded-2xl bg-[#FAF8FF] flex flex-col items-center justify-center text-center px-4">
          <p className="text-xs font-bold text-slate-500">
            Belum ada sesi aktivitas kelas yang tercatat minggu ini.
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            Grafik akan otomatis terisi saat siswa memulai sesi belajar di aplikasi.
          </p>
        </div>
      ) : (
        <div className="h-52 flex items-end gap-3 sm:gap-5 px-3 pt-6 pb-2 bg-[#FAF8FF] rounded-2xl">
          {DAYS.map((day, idx) => {
            const count = countsByDay[idx];
            const heightPct =
              count === 0 ? 6 : Math.max(16, Math.round((count / maxCount) * 100));
            return (
              <div
                key={day}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
              >
                <span className="text-xs font-extrabold text-[#6342E8]">
                  {count}
                </span>
                <div
                  className={`w-full max-w-[38px] rounded-t-xl transition-all ${
                    count === 0
                      ? "bg-slate-200/70"
                      : "bg-gradient-to-t from-[#6342E8] to-[#9B82FF]"
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[11px] font-semibold text-slate-500">
                  {day}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
