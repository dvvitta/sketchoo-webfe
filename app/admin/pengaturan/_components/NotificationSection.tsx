"use client";

import { settingsService } from "@/services/settings.service";
import { NotificationSettings } from "../types/settings";

interface NotificationSectionProps {
  value: NotificationSettings;
  onChange: (next: NotificationSettings) => void;
  onSavingChange: (saving: boolean) => void;
  onNotify: (type: "success" | "error", text: string) => void;
  lang?: "id" | "en";
}

const ITEMS: Array<{
  key: keyof NotificationSettings;
  title: { id: string; en: string };
  desc: { id: string; en: string };
  badgeClass: string;
}> = [
  {
    key: "studentActivity",
    title: { id: "Notifikasi Aktivitas Siswa", en: "Student Activity Notifications" },
    desc: { id: "Notifikasi saat siswa menyelesaikan aktivitas", en: "Notify when students complete activities" },
    badgeClass: "bg-amber-50 text-amber-500",
  },
  {
    key: "weeklyReport",
    title: { id: "Notifikasi Laporan", en: "Report Notifications" },
    desc: { id: "Notifikasi laporan mingguan", en: "Weekly report notifications" },
    badgeClass: "bg-blue-50 text-blue-500",
  },
  {
    key: "systemInfo",
    title: { id: "Notifikasi Informasi", en: "System Announcements" },
    desc: { id: "Pengumuman penting dari SKETCHOO", en: "Important announcements from SKETCHOO" },
    badgeClass: "bg-orange-50 text-orange-500",
  },
];

export default function NotificationSection({
  value,
  onChange,
  onSavingChange,
  onNotify,
  lang = "id",
}: NotificationSectionProps) {
  const handleToggle = async (key: keyof NotificationSettings) => {
    const prev = value;
    const updated: NotificationSettings = { ...value, [key]: !value[key] };
    onChange(updated);
    onSavingChange(true);

    try {
      await settingsService.updatePreferences({ notifications: updated });
      onNotify("success", "Preferensi notifikasi berhasil diperbarui.");
    } catch (err: unknown) {
      onChange(prev);
      onNotify(
        "error",
        err instanceof Error ? err.message : "Gagal memperbarui notifikasi."
      );
    } finally {
      onSavingChange(false);
    }
  };

  return (
    <section className="bg-white rounded-3xl border border-slate-200/70 p-6 shadow-2xs">
      <div className="flex items-start gap-3 mb-5">
        <span className="w-8 h-8 rounded-xl bg-[#EDE9FE] text-[#7C5CFC] flex items-center justify-center shrink-0 mt-0.5">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </span>
        <div>
          <h3 className="text-sm font-extrabold text-[#181A2A]">
            {lang === "en" ? "Notifications" : "Notifikasi"}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === "en"
              ? "Choose which notifications you want to receive."
              : "Pilih jenis notifikasi yang ingin Anda terima."}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {ITEMS.map((item) => {
          const active = value[item.key];
          return (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${item.badgeClass}`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#181A2A]">
                    {item.title[lang]}
                  </p>
                  <p className="text-[11px] text-slate-400">{item.desc[lang]}</p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={active}
                aria-label={item.title[lang]}
                onClick={() => handleToggle(item.key)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                  active ? "bg-[#6C47FF]" : "bg-slate-200"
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
    </section>
  );
}