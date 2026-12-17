"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function ActivityTrendChart() {
  const [range, setRange] = useState<"7 Hari" | "30 Hari" | "90 Hari">("7 Hari");

  const xLabels = ["28 Apr", "29 Apr", "30 Apr", "1 Mei", "2 Mei", "3 Mei", "4 Mei"];

  // Koordinat Y pada viewBox 0..620 x 0..220 (0 -> y:180, 20K -> y:30)
  const studentPts = [
    { x: 65, y: 112 },
    { x: 150, y: 66 },
    { x: 235, y: 74 },
    { x: 320, y: 50 },
    { x: 405, y: 46 },
    { x: 490, y: 44 },
    { x: 575, y: 42 },
  ];

  const teacherPts = [
    { x: 65, y: 146 },
    { x: 150, y: 124 },
    { x: 235, y: 126 },
    { x: 320, y: 114 },
    { x: 405, y: 108 },
    { x: 490, y: 102 },
    { x: 575, y: 112 },
  ];

  const activityPts = [
    { x: 65, y: 164 },
    { x: 150, y: 148 },
    { x: 235, y: 144 },
    { x: 320, y: 138 },
    { x: 405, y: 132 },
    { x: 490, y: 128 },
    { x: 575, y: 148 },
  ];

  const toPoly = (pts: Array<{ x: number; y: number }>) =>
    pts.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header & Range Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[#6B4DF6]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
            </svg>
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
            Tren Aktivitas Pengguna
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          {(["7 Hari", "30 Hari", "90 Hari"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRange(item)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                range === item
                  ? "bg-[#6B4DF6] text-white shadow-2xs"
                  : "bg-[#F4F3FF] text-slate-500 hover:bg-[#EAE7FF]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 text-[11px] font-bold text-slate-600 mb-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6B4DF6]" />
          <span>Siswa</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span>Guru</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
          <span>Aktivitas</span>
        </span>
      </div>

      {/* Chart SVG */}
      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 630 205" className="w-full h-auto min-w-[450px]">
          {[
            { y: 30, label: "20K" },
            { y: 80, label: "15K" },
            { y: 130, label: "10K" },
            { y: 155, label: "5K" },
            { y: 180, label: "0" },
          ].map((row) => (
            <g key={row.label}>
              <text
                x="44"
                y={row.y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px] font-semibold"
              >
                {row.label}
              </text>
              <line
                x1="54"
                y1={row.y}
                x2="585"
                y2={row.y}
                stroke="#F1F5F9"
                strokeWidth="1.2"
              />
            </g>
          ))}

          {/* Garis Siswa */}
          <polyline
            fill="none"
            stroke="#6B4DF6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={toPoly(studentPts)}
          />
          {studentPts.map((p, idx) => (
            <circle
              key={`s-${idx}`}
              cx={p.x}
              cy={p.y}
              r="3"
              fill="#FFFFFF"
              stroke="#6B4DF6"
              strokeWidth="2"
            />
          ))}

          {/* Garis Guru */}
          <polyline
            fill="none"
            stroke="#FBBF24"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={toPoly(teacherPts)}
          />
          {teacherPts.map((p, idx) => (
            <circle
              key={`t-${idx}`}
              cx={p.x}
              cy={p.y}
              r="2.8"
              fill="#FFFFFF"
              stroke="#FBBF24"
              strokeWidth="2"
            />
          ))}

          {/* Garis Aktivitas */}
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={toPoly(activityPts)}
          />
          {activityPts.map((p, idx) => (
            <circle
              key={`a-${idx}`}
              cx={p.x}
              cy={p.y}
              r="2.8"
              fill="#FFFFFF"
              stroke="#38BDF8"
              strokeWidth="2"
            />
          ))}

          {/* Badge Angka di Kanan */}
          <g transform="translate(578, 33)">
            <rect width="42" height="17" rx="8.5" fill="#6B4DF6" />
            <text
              x="21"
              y="12"
              textAnchor="middle"
              className="fill-white text-[9.5px] font-extrabold"
            >
              18.4K
            </text>
          </g>
          <g transform="translate(578, 103)">
            <rect width="36" height="17" rx="8.5" fill="#FBBF24" />
            <text
              x="18"
              y="12"
              textAnchor="middle"
              className="fill-amber-950 text-[9.5px] font-extrabold"
            >
              3.2K
            </text>
          </g>
          <g transform="translate(578, 140)">
            <rect width="42" height="17" rx="8.5" fill="#7DD3FC" />
            <text
              x="21"
              y="12"
              textAnchor="middle"
              className="fill-sky-950 text-[9.5px] font-extrabold"
            >
              24.8K
            </text>
          </g>

          {/* Label X-Axis */}
          {xLabels.map((lbl, i) => (
            <text
              key={lbl}
              x={65 + i * 85}
              y="198"
              textAnchor="middle"
              className="fill-slate-400 text-[10px] font-semibold"
            >
              {lbl}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}