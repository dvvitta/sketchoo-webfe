"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface FeatureTogglesData {
  sketchChallenge: boolean;
  jelajahCilik: boolean;
  sketchToStory: boolean;
  leaderboard: boolean;
}

interface FeatureSettingsCardProps {
  features: FeatureTogglesData;
  onChange: (updated: FeatureTogglesData) => void;
}

export default function FeatureSettingsCard({
  features,
  onChange,
}: FeatureSettingsCardProps) {
  const rows: Array<{
    key: keyof FeatureTogglesData;
    title: string;
    subtitle: string;
    icon: string;
    iconColor: string;
  }> = [
    {
      key: "sketchChallenge",
      title: "Sketch Challenge",
      subtitle: "Aktifkan tantangan menggambar harian",
      icon: "✎",
      iconColor: "text-sky-500",
    },
    {
      key: "jelajahCilik",
      title: "Jelajah Cilik",
      subtitle: "Aktifkan fitur eksplorasi interaktif",
      icon: "🧭",
      iconColor: "text-emerald-600",
    },
    {
      key: "sketchToStory",
      title: "Sketch-to-Story",
      subtitle: "Aktifkan fitur cerita dari gambar",
      icon: "✦",
      iconColor: "text-[#6B4DF6]",
    },
    {
      key: "leaderboard",
      title: "Leaderboard",
      subtitle: "Aktifkan fitur peringkat pengguna",
      icon: "🏆",
      iconColor: "text-amber-500",
    },
  ];

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z" />
          </svg>
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Pengaturan Fitur
        </h3>
      </div>

      <div className="space-y-3.5">
        {rows.map((row) => {
          const active = features[row.key];
          return (
            <div
              key={row.key}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span className={`${row.iconColor} text-sm mt-0.5 shrink-0`}>
                  {row.icon}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-700">
                    {row.title}
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {row.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={active}
                onClick={() => onChange({ ...features, [row.key]: !active })}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
                  active ? "bg-[#6B4DF6]" : "bg-slate-200"
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    active ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}