"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { SuperadminDashboardData } from "@/services/superadmin.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

interface SuperAdminStatCardsProps {
  dashboard?: SuperadminDashboardData | null;
  totalSchools?: number | null;
  isLoading?: boolean;
}

export default function SuperAdminStatCards({
  dashboard,
  totalSchools,
  isLoading = false,
}: SuperAdminStatCardsProps) {
  const stats = [
    {
      id: "users",
      value: isLoading ? "..." : String(dashboard?.active_school_memberships ?? 0),
      label: "Admin Sekolah Aktif",
      growth: "Aktif",
      bgGradient: "from-[#EDE9FE] to-[#DDD6FE]",
      borderColor: "border-[#D8B4FE]/40",
      iconColor: "text-[#6D28D9]",
      topIcon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      ),
      decoIcon: (
        <div className="w-16 h-16 rounded-2xl bg-[#C4B5FD]/50 flex items-center justify-center text-[#7C3AED]/70 rotate-3">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
          </svg>
        </div>
      ),
    },
    {
      id: "classes",
      value: isLoading ? "..." : String(dashboard?.active_schools ?? 0),
      label: "Sekolah Aktif",
      growth: "Aktif",
      bgGradient: "from-[#E0F7FA] to-[#CCFBF1]",
      borderColor: "border-[#99F6E4]/60",
      iconColor: "text-[#0284C7]",
      topIcon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z" />
        </svg>
      ),
      decoIcon: (
        <div className="w-16 h-16 rounded-2xl bg-[#99F6E4]/60 flex items-center justify-center text-[#0D9488]/80 -rotate-3">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
          </svg>
        </div>
      ),
    },
    {
      id: "points",
      value: isLoading ? "..." : String(totalSchools ?? dashboard?.active_schools ?? 0),
      label: "Total Sekolah Terdaftar",
      growth: "Terdaftar",
      bgGradient: "from-[#FEF9C3] to-[#FDE68A]/70",
      borderColor: "border-[#FDE047]/60",
      iconColor: "text-[#EAB308]",
      topIcon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ),
      decoIcon: (
        <div className="w-16 h-16 rounded-2xl bg-[#FDE047]/40 flex items-center justify-center text-[#F59E0B]/80 rotate-6">
          <svg className="w-11 h-11" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        </div>
      ),
    },
    {
      id: "activities",
      value: isLoading ? "..." : String(dashboard?.active_sessions ?? 0),
      label: "Sesi Belajar Aktif",
      growth: "Live",
      bgGradient: "from-[#E0E7FF] to-[#DBEAFE]",
      borderColor: "border-[#BFDBFE]/60",
      iconColor: "text-[#4F46E5]",
      topIcon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
        </svg>
      ),
      decoIcon: (
        <div className="w-16 h-16 rounded-2xl bg-[#BFDBFE]/60 flex items-center justify-center text-[#3B82F6]/80 -rotate-3">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8.5 13.5l-3.5-3.5 1.41-1.41L10.5 13.67l4.59-4.59L16.5 10.5l-6 6z" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6 ${jakarta.className}`}
    >
      {stats.map((item) => (
        <div
          key={item.id}
          className={`bg-gradient-to-br ${item.bgGradient} border ${item.borderColor} rounded-3xl p-5 flex items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5`}
        >
          <div>
            <div className={`${item.iconColor} mb-2`}>{item.topIcon}</div>
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#1E1B4B] leading-tight">
              {item.value}
            </h2>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">
              {item.label}
            </p>
            <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-600 mt-2">
              <span>↑</span>
              <span>{item.growth}</span>
            </div>
          </div>

          <div className="shrink-0">{item.decoIcon}</div>
        </div>
      ))}
    </div>
  );
}