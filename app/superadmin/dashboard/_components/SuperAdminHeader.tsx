"use client";

import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function SuperAdminHeader() {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [headerInfo, setHeaderInfo] = useState({
    date: "",
    name: "Superadmin",
  });

  useEffect(() => {
    queueMicrotask(() => {
      const today = new Date();
      const formattedDate = new Intl.DateTimeFormat("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
        .format(today)
        .replace(/\./g, "");

      let storedName = "Superadmin";
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("user_name");
        const savedEmail = localStorage.getItem("user_email");
        if (saved && saved !== "null") storedName = saved;
        else if (savedEmail) storedName = savedEmail.split("@")[0];
      }

      setHeaderInfo({
        date: formattedDate,
        name: storedName,
      });
    });
  }, []);

  return (
    <header
      className={`flex flex-wrap items-center justify-between gap-4 mb-6 ${jakarta.className}`}
    >
      <div>
        <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#1E1B4B] tracking-tight flex items-center gap-2">
          <span>Halo, {headerInfo.name}!</span>
          <span className="text-2xl" role="img" aria-label="crown">
            👑
          </span>
        </h1>
        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
          Kelola seluruh data dan pengaturan aplikasi SKETCHOO
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Tanggal */}
        <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-slate-200/80 text-xs font-bold text-slate-700 shadow-xs">
          <svg
            className="w-4 h-4 text-[#6B4DF6]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>{headerInfo.date || "Memuat..."}</span>
        </div>

        {/* Tombol Notifikasi */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsNotifOpen((prev) => !prev)}
            className="relative w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-slate-50 shadow-xs transition cursor-pointer"
            aria-label="Notifikasi"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-50">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <h4 className="text-xs font-extrabold text-[#1E1B4B]">Notifikasi</h4>
                <button
                  type="button"
                  onClick={() => setIsNotifOpen(false)}
                  className="text-[11px] font-semibold text-slate-500 hover:text-[#6B4DF6] cursor-pointer"
                >
                  Tutup
                </button>
              </div>
              <p className="text-xs text-slate-500 py-4 text-center">
                Belum ada notifikasi baru.
              </p>
            </div>
          )}
        </div>

        {/* Avatar Bulat */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B72FA] to-[#6B4DF6] text-white font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0">
          {headerInfo.name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}