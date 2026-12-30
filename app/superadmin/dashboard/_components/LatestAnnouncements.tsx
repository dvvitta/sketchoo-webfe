"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AuditLogItem } from "@/services/superadmin.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface LatestAnnouncementsProps {
  auditLogs?: AuditLogItem[];
  isLoading?: boolean;
}

export default function LatestAnnouncements({
  auditLogs = [],
  isLoading = false,
}: LatestAnnouncementsProps) {
  const latest = auditLogs.slice(0, 4);

  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[#6B4DF6]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1l5 3V6L5 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z" />
            </svg>
          </span>
          <h3 className="font-extrabold text-base text-[#1E1B4B]">
            Log Aktivitas Terbaru
          </h3>
        </div>

        <Link
          href="/superadmin/reports"
          className="text-xs font-bold text-[#6B4DF6] hover:underline flex items-center gap-1"
        >
          <span>Lihat Semua</span>
          <span>→</span>
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : latest.length === 0 ? (
        <div className="py-10 text-center text-xs font-medium text-slate-400">
          Belum ada aktivitas terbaru tercatat di database.
        </div>
      ) : (
        <div className="space-y-3">
          {latest.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 p-2.5 rounded-2xl hover:bg-[#FAF9FF] transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold text-slate-800 truncate">
                    {item.action}
                  </h4>
                  <p className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                    Target: {item.target_type}
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
                {new Intl.DateTimeFormat("id-ID", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                }).format(new Date(item.created_at))}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
