"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function PlatformActivities() {
  const [filter, setFilter] = useState("Hari Ini");

  const activities = [
    {
      name: "Sketch Challenge",
      count: "8.7K kali",
      growth: "+18%",
      iconBg: "bg-[#EDE9FE]",
      iconColor: "text-[#6D28D9]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3a9 9 0 000 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
      ),
    },
    {
      name: "Jelajah Cilik",
      count: "5.1K kali",
      growth: "+12%",
      iconBg: "bg-[#CCFBF1]",
      iconColor: "text-[#0D9488]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1z" />
        </svg>
      ),
    },
    {
      name: "Sketch-to-Story",
      count: "3.2K kali",
      growth: "+10%",
      iconBg: "bg-[#FEF3C7]",
      iconColor: "text-[#D97706]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 12V9l5 3-5 3z" />
        </svg>
      ),
    },
    {
      name: "Leaderboard",
      count: "2.9K kali",
      growth: "+15%",
      iconBg: "bg-[#DBEAFE]",
      iconColor: "text-[#2563EB]",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between ${jakarta.className}`}
    >
      {/* Header */}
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

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-[#F8F7FE] border border-slate-200/80 text-xs font-bold text-slate-600 rounded-full px-3 py-1.5 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Hari Ini">Hari Ini</option>
          <option value="Minggu Ini">Minggu Ini</option>
          <option value="Bulan Ini">Bulan Ini</option>
        </select>
      </div>

      {/* Daftar Item Aktivitas */}
      <div className="space-y-3">
        {activities.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF9FF] hover:bg-[#F3F0FF] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}
              >
                {item.icon}
              </div>
              <span className="font-bold text-xs sm:text-[13px] text-slate-800">
                {item.name}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-extrabold text-xs text-slate-700">
                {item.count}
              </span>
              <span className="text-[11px] font-extrabold text-emerald-600">
                ↑ {item.growth}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}