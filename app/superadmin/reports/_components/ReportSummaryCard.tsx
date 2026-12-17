"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function ReportSummaryCard() {
  const summaryItems = [
    {
      id: "learning-activity",
      label: "Aktivitas Pembelajaran",
      growth: "+12%",
      value: "24.8K",
      iconBg: "bg-[#EDE9FE]",
      iconColor: "text-[#6D28D9]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z" />
        </svg>
      ),
    },
    {
      id: "avg-time",
      label: "Rata-rata Waktu Belajar",
      growth: "+8%",
      value: "12.5 mnt",
      iconBg: "bg-[#FEF3C7]",
      iconColor: "text-[#D97706]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
        </svg>
      ),
    },
    {
      id: "completion-rate",
      label: "Tingkat Penyelesaian Misi",
      growth: "+10%",
      value: "92%",
      iconBg: "bg-[#DCFCE7]",
      iconColor: "text-[#059669]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      ),
    },
    {
      id: "user-growth",
      label: "Pertumbuhan Pengguna",
      growth: "+15%",
      value: "8.2K",
      iconBg: "bg-[#E0E7FF]",
      iconColor: "text-[#4F46E5]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
        </svg>
      ),
    },
  ];

  const handleDownloadReport = () => {
    const csvRows = [
      "Metrik,Pertumbuhan,Nilai",
      ...summaryItems.map((s) => `"${s.label}",${s.growth},"${s.value}"`),
    ];
    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "ringkasan-laporan-sketchoo.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-amber-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
            Ringkasan Laporan
          </h3>
        </div>

        <div className="space-y-3">
          {summaryItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 py-1.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}
                >
                  {item.icon}
                </div>
                <span className="text-xs font-bold text-slate-700 truncate">
                  {item.label}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] font-extrabold text-emerald-600">
                  ↑ {item.growth}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-[#1E1B4B] min-w-[54px] text-right">
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleDownloadReport}
        className="w-full mt-5 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#6B4DF6] to-[#7E57FA] hover:from-[#5A38F5] hover:to-[#7046FA] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
      >
        <span>↓</span>
        <span>Unduh Laporan</span>
      </button>
    </div>
  );
}