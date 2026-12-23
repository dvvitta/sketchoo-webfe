"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { AuditLogItem } from "@/services/superadmin.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface ActivityReportRow {
  id: string;
  time: string;
  userName: string;
  activityType: string;
  detail: string;
  status: "Sukses" | "Pending";
  avatarBg: string;
  avatarText: string;
}

function mapAuditLogToRow(log: AuditLogItem): ActivityReportRow {
  const date = new Date(log.created_at);
  const time = Number.isNaN(date.getTime())
    ? log.created_at
    : date.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
  return {
    id: log.id,
    time,
    userName: log.actor_user_id ? `Admin (${log.actor_user_id.slice(0, 6)})` : "Sistem",
    activityType: log.action,
    detail: log.target_id ? `${log.target_type} • ${log.target_id.slice(0, 8)}` : log.target_type,
    status: "Sukses",
    avatarBg: "bg-indigo-100",
    avatarText: "text-indigo-800",
  };
}

export default function RecentActivityTable({
  auditLogs = [],
}: {
  auditLogs?: AuditLogItem[];
}) {
  const rows = auditLogs.map(mapAuditLogToRow);

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[#6B4DF6]">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
          </svg>
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Laporan Aktivitas Terbaru
        </h3>
      </div>

      {/* Tabel */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#F4F3FF] text-[#4C3D99] font-extrabold">
              <th className="py-3 px-3 rounded-l-xl whitespace-nowrap">Waktu</th>
              <th className="py-3 px-3 whitespace-nowrap">Nama Pengguna</th>
              <th className="py-3 px-3 whitespace-nowrap">Jenis Aktivitas</th>
              <th className="py-3 px-3 whitespace-nowrap">Detail</th>
              <th className="py-3 px-3 rounded-r-xl whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  Belum ada log aktivitas tercatat.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                    {row.time}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-full ${row.avatarBg} ${row.avatarText} flex items-center justify-center font-extrabold text-[11px] shrink-0`}
                      >
                        {row.userName.charAt(0)}
                      </div>
                      <span className="font-extrabold text-slate-800">
                        {row.userName}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                    {row.activityType}
                  </td>
                  <td className="py-3 px-3 text-[#4F46E5] font-bold whitespace-nowrap">
                    {row.detail}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-emerald-700 text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mt-5 pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
        <span>Menampilkan 1–5 dari 1.000 data</span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-400 cursor-pointer"
          >
            &lsaquo;
          </button>
          <button
            type="button"
            className="w-6 h-6 rounded-full bg-[#6B4DF6] text-white font-bold flex items-center justify-center"
          >
            1
          </button>
          <button
            type="button"
            className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            2
          </button>
          <button
            type="button"
            className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            3
          </button>
          <span className="px-1 text-slate-400">...</span>
          <button
            type="button"
            className="w-7 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            200
          </button>
          <button
            type="button"
            className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600 cursor-pointer"
          >
            &rsaquo;
          </button>
        </div>
      </div>
    </div>
  );
}