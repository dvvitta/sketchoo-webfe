"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { AuditLogItem } from "@/services/superadmin.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface PlatformActivitiesProps {
  auditLogs?: AuditLogItem[];
  isLoading?: boolean;
}

export default function PlatformActivities({
  auditLogs = [],
  isLoading = false,
}: PlatformActivitiesProps) {
  const countsByAction = auditLogs.reduce<Record<string, number>>((acc, item) => {
    const key = item.action || "unknown";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const entries = Object.entries(countsByAction).slice(0, 5);

  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2">
          <span className="text-[#6B4DF6]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 2v11h3v9l7-12h-4l4-8z" />
            </svg>
          </span>
          <h3 className="font-extrabold text-base text-[#1E1B4B]">
            Aktivitas Platform
          </h3>
        </div>
        <span className="text-[11px] font-bold text-[#6B4DF6] bg-[#F8F7FE] px-3 py-1 rounded-full">
          Data Live
        </span>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <div className="py-10 text-center text-xs font-medium text-slate-400">
          Belum ada aktivitas platform tercatat di server.
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map(([action, count]) => (
            <div
              key={action}
              className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF9FF] hover:bg-[#F3F0FF] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#EDE9FE] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-800 truncate">
                    {action}
                  </p>
                  <p className="text-[11px] text-slate-400">Audit log sistem</p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-[#6B4DF6] bg-white px-2.5 py-1 rounded-full border border-purple-100 shrink-0">
                {count}x
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
