"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function UserStatCards({
  totalStudents = 0,
  totalTeachers = 0,
  totalSuperadmins = 0,
  totalUsers = 0,
}: {
  totalStudents?: number;
  totalTeachers?: number;
  totalSuperadmins?: number;
  totalUsers?: number;
}) {
  const stats = [
    {
      id: "students",
      label: "Total Siswa",
      value: String(totalStudents),
      growth: "Aktif",
      bgGradient: "from-[#EDE9FE] to-[#F3E8FF]",
      borderColor: "border-[#DDD6FE]/70",
      avatarBg: "bg-[#FBCFE8]",
      icon: (
        <svg className="w-8 h-8 text-[#E11D48]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      ),
    },
    {
      id: "teachers",
      label: "Total Guru",
      value: String(totalTeachers),
      growth: "Aktif",
      bgGradient: "from-[#DCFCE7] to-[#CCFBF1]",
      borderColor: "border-[#A7F3D0]/70",
      avatarBg: "bg-[#FED7AA]",
      icon: (
        <svg className="w-8 h-8 text-[#0D9488]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
        </svg>
      ),
    },
    {
      id: "superadmins",
      label: "Total Superadmin",
      value: String(totalSuperadmins),
      growth: "Aktif",
      bgGradient: "from-[#FEF9C3] to-[#FEF3C7]",
      borderColor: "border-[#FDE68A]/70",
      avatarBg: "bg-[#FDE047]/50",
      icon: (
        <svg className="w-8 h-8 text-[#EAB308]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
        </svg>
      ),
    },
    {
      id: "all-users",
      label: "Total Pengguna",
      value: String(totalUsers),
      growth: "Live",
      bgGradient: "from-[#E0F2FE] to-[#DBEAFE]",
      borderColor: "border-[#BFDBFE]/70",
      avatarBg: "bg-[#93C5FD]/50",
      icon: (
        <svg className="w-8 h-8 text-[#2563EB]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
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
          className={`bg-gradient-to-br ${item.bgGradient} border ${item.borderColor} rounded-3xl p-4 sm:p-5 flex items-center gap-4 shadow-2xs transition-transform hover:-translate-y-0.5`}
        >
          <div
            className={`w-14 h-14 rounded-2xl ${item.avatarBg} flex items-center justify-center shrink-0 shadow-2xs`}
          >
            {item.icon}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-600 truncate">
              {item.label}
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B] leading-tight mt-0.5">
              {item.value}
            </h3>
            <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-600 mt-1">
              <span>↑</span>
              <span>{item.growth}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}