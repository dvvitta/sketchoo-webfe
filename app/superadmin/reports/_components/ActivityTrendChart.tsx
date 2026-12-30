"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { AuditLogItem } from "@/services/superadmin.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface ActivityTrendChartProps {
  auditLogs?: AuditLogItem[];
}

export default function ActivityTrendChart({
  auditLogs = [],
}: ActivityTrendChartProps) {
  const groupedByDate = auditLogs.reduce<Record<string, number>>((acc, item) => {
    const day = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
    }).format(new Date(item.created_at));
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});

  const bars = Object.entries(groupedByDate).slice(-7);
  const maxVal = Math.max(1, ...bars.map(([, count]) => count));

  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2">
          <span className="text-[#6B4DF6]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </span>
          <h3 className="font-extrabold text-base text-[#1E1B4B]">
            Tren Aktivitas Audit Sistem
          </h3>
        </div>
        <span className="text-[11px] font-bold text-[#6B4DF6] bg-[#F8F7FE] px-3 py-1 rounded-full">
          {auditLogs.length} Aktivitas
        </span>
      </div>

      {bars.length === 0 ? (
        <div className="h-52 rounded-2xl bg-[#FAF9FF] flex items-center justify-center text-xs font-medium text-slate-400">
          Belum ada data aktivitas tercatat di database.
        </div>
      ) : (
        <div className="h-52 flex items-end gap-4 px-4 pt-6 pb-2 bg-[#FAF9FF] rounded-2xl">
          {bars.map(([label, count]) => {
            const heightPct = Math.max(15, Math.round((count / maxVal) * 100));
            return (
              <div key={label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-xs font-extrabold text-[#6B4DF6]">{count}</span>
                <div
                  className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-[#6B4DF6] to-[#A78BFA] transition-all"
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[11px] font-semibold text-slate-500 truncate">{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
