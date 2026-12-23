"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function ContentStatCards({
  totalContent = 0,
  totalImages = 0,
  totalStories = 0,
  totalVideos = 0,
}: {
  totalContent?: number;
  totalImages?: number;
  totalStories?: number;
  totalVideos?: number;
}) {
  const stats = [
    {
      id: "total-content",
      label: "Total Konten",
      value: String(totalContent),
      growth: "Aktif",
      bgGradient: "from-[#EDE9FE] to-[#F3E8FF]",
      borderColor: "border-[#DDD6FE]/70",
      iconBg: "bg-[#DDD6FE]/70",
      icon: (
        <svg className="w-8 h-8 text-[#6D28D9]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1z" />
        </svg>
      ),
    },
    {
      id: "images",
      label: "Gambar",
      value: String(totalImages),
      growth: "Aktif",
      bgGradient: "from-[#DCFCE7] to-[#CCFBF1]",
      borderColor: "border-[#A7F3D0]/70",
      iconBg: "bg-[#A7F3D0]/60",
      icon: (
        <svg className="w-8 h-8 text-[#10B981]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
        </svg>
      ),
    },
    {
      id: "stories",
      label: "Cerita",
      value: String(totalStories),
      growth: "Aktif",
      bgGradient: "from-[#FEF9C3] to-[#FEF3C7]",
      borderColor: "border-[#FDE68A]/70",
      iconBg: "bg-[#FDE68A]/60",
      icon: (
        <svg className="w-8 h-8 text-[#F59E0B]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ),
    },
    {
      id: "videos",
      label: "Video",
      value: String(totalVideos),
      growth: "Aktif",
      bgGradient: "from-[#E0F2FE] to-[#DBEAFE]",
      borderColor: "border-[#BFDBFE]/70",
      iconBg: "bg-[#BFDBFE]/60",
      icon: (
        <svg className="w-8 h-8 text-[#4F46E5]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4zm-7 11.5v-7l5 3.5-5 3.5z" />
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
            className={`w-14 h-14 rounded-2xl ${item.iconBg} flex items-center justify-center shrink-0 shadow-2xs`}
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