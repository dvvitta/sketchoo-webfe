"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function UserGrowthChart() {
  const [period, setPeriod] = useState("30 Hari Terakhir");

  const points = [
    { x: 40, y: 155, label: "1 Apr" },
    { x: 78, y: 138 },
    { x: 116, y: 132 },
    { x: 154, y: 122 },
    { x: 192, y: 135, label: "7 Apr" },
    { x: 230, y: 112 },
    { x: 268, y: 120 },
    { x: 306, y: 105 },
    { x: 344, y: 92, label: "14 Apr" },
    { x: 382, y: 108 },
    { x: 420, y: 98 },
    { x: 458, y: 78, label: "21 Apr" },
    { x: 496, y: 84 },
    { x: 534, y: 68 },
    { x: 572, y: 42, label: "28 Apr", highlight: true },
    { x: 605, y: 56 },
  ];

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = `40,185 ${polylinePoints} 605,185`;

  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between ${jakarta.className}`}
    >
      {/* Header Kartu */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[#6B4DF6]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </span>
          <h3 className="font-extrabold text-base text-[#1E1B4B]">
            Pertumbuhan Pengguna
          </h3>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="bg-[#F8F7FE] border border-slate-200/80 text-xs font-bold text-slate-600 rounded-full px-3.5 py-1.5 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="30 Hari Terakhir">30 Hari Terakhir</option>
          <option value="7 Hari Terakhir">7 Hari Terakhir</option>
          <option value="Tahun Ini">Tahun Ini</option>
        </select>
      </div>

      {/* Area Chart SVG */}
      <div className="relative w-full overflow-x-auto">
        <svg viewBox="0 0 640 215" className="w-full h-auto min-w-[460px]">
          <defs>
            <linearGradient id="userGrowthFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Labels */}
          {[
            { y: 35, label: "15K" },
            { y: 85, label: "10K" },
            { y: 135, label: "5K" },
            { y: 185, label: "0" },
          ].map((row) => (
            <g key={row.label}>
              <text
                x="28"
                y={row.y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[11px] font-semibold"
              >
                {row.label}
              </text>
              <line
                x1="40"
                y1={row.y}
                x2="615"
                y2={row.y}
                stroke="#F1F5F9"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Area Gradient */}
          <polygon points={areaPoints} fill="url(#userGrowthFill)" />

          {/* Garis Utama */}
          <polyline
            fill="none"
            stroke="#6B4DF6"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Titik-titik Data */}
          {points.map((pt, idx) => (
            <g key={idx}>
              {pt.highlight ? (
                <>
                  {/* Tooltip Pill */}
                  <g transform={`translate(${pt.x - 125}, ${pt.y - 34})`}>
                    <rect
                      width="135"
                      height="26"
                      rx="13"
                      fill="#FFFFFF"
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <circle cx="14" cy="13" r="3.5" fill="#6B4DF6" />
                    <text
                      x="24"
                      y="17"
                      className="fill-[#4F46E5] text-[11px] font-extrabold"
                    >
                      12.530 pengguna
                    </text>
                  </g>
                  {/* Highlight Node */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="6"
                    fill="#FFFFFF"
                    stroke="#6B4DF6"
                    strokeWidth="3.5"
                  />
                </>
              ) : (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="3.2"
                  fill="#FFFFFF"
                  stroke="#6B4DF6"
                  strokeWidth="2"
                />
              )}

              {/* X-Axis Labels */}
              {pt.label && (
                <text
                  x={pt.x}
                  y="206"
                  textAnchor="middle"
                  className="fill-slate-400 text-[11px] font-semibold"
                >
                  {pt.label}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}