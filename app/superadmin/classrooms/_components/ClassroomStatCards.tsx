"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function ClassroomStatCards({
  totalClasses = 0,
  totalStudents = 0,
  totalTeachers = 0,
  totalSchools = 0,
}: {
  totalClasses?: number;
  totalStudents?: number;
  totalTeachers?: number;
  totalSchools?: number;
}) {
  const stats = [
    {
      id: "total-classes",
      label: "Total Kelas",
      value: String(totalClasses),
      growth: "Aktif",
      bgGradient: "from-[#EDE9FE] to-[#F3E8FF]",
      borderColor: "border-[#DDD6FE]/70",
      badgeBg: "bg-[#FBCFE8]/70",
      icon: (
        <svg className="w-8 h-8 text-[#7C3AED]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3L2 8l10 5 8-4v6h2V8L12 3zm-6 8.18V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.82l-6 3-6-3z" />
        </svg>
      ),
    },
    {
      id: "total-students",
      label: "Total Siswa",
      value: String(totalStudents),
      growth: "Aktif",
      bgGradient: "from-[#DCFCE7] to-[#D1FAE5]",
      borderColor: "border-[#A7F3D0]/70",
      badgeBg: "bg-[#FED7AA]/80",
      icon: (
        <svg className="w-8 h-8 text-[#EA580C]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      ),
    },
    {
      id: "total-teachers",
      label: "Total Guru",
      value: String(totalTeachers),
      growth: "Aktif",
      bgGradient: "from-[#FEF9C3] to-[#FEF3C7]",
      borderColor: "border-[#FDE68A]/70",
      badgeBg: "bg-[#FDE047]/50",
      icon: (
        <svg className="w-8 h-8 text-[#0D9488]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      ),
    },
    {
      id: "total-schools",
      label: "Total Sekolah",
      value: String(totalSchools),
      growth: "Terdaftar",
      bgGradient: "from-[#E0F2FE] to-[#DBEAFE]",
      borderColor: "border-[#BFDBFE]/70",
      badgeBg: "bg-[#93C5FD]/50",
      icon: (
        <svg className="w-8 h-8 text-[#4F46E5]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3L1 9l2 1.09V17h2v-5.82l7 3.5 7-3.5V17h2v-6.91L23 9 12 3zm0 9.18L6.18 9.27 12 6.36l5.82 2.91L12 12.18z" />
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
            className={`w-14 h-14 rounded-2xl ${item.badgeBg} flex items-center justify-center shrink-0 shadow-2xs`}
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