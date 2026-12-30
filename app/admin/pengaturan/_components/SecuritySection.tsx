"use client";

import React, { useState } from "react";
import { settingsService } from "@/services/settings.service";
import { LoginSessionItem } from "../types/settings";

interface SecuritySectionProps {
  onNotify: (type: "success" | "error", text: string) => void;
  lang?: "id" | "en";
}

const FALLBACK_SESSIONS: LoginSessionItem[] = [
  {
    id: "current-session",
    device: "Laptop / Desktop Browser",
    browser: "Chrome / Firefox",
    location: "Sesi Aktif Saat Ini",
    lastActive: "Baru saja",
    isCurrent: true,
  },
];

export default function SecuritySection({ onNotify, lang = "id" }: SecuritySectionProps) {
  const [isPassOpen, setIsPassOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passSaving, setPassSaving] = useState(false);
  const [passError, setPassError] = useState("");

  const [isSessionsOpen, setIsSessionsOpen] = useState(false);
  const [sessions, setSessions] = useState<LoginSessionItem[]>(FALLBACK_SESSIONS);
  const [loadingSessions, setLoadingSessions] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError("");

    if (newPassword.length < 6) {
      setPassError("Kata sandi baru minimal 6 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError("Konfirmasi kata sandi baru tidak cocok.");
      return;
    }

    setPassSaving(true);
    try {
      await settingsService.changePassword({ currentPassword, newPassword });
      setIsPassOpen(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onNotify("success", "Kata sandi akun berhasil diubah.");
    } catch (err: unknown) {
      setPassError(
        err instanceof Error ? err.message : "Gagal mengubah kata sandi."
      );
    } finally {
      setPassSaving(false);
    }
  };

  const openSessionsModal = async () => {
    setIsSessionsOpen(true);
    setLoadingSessions(true);
    try {
      const list = await settingsService.getSessions();
      if (list.length > 0) setSessions(list);
    } finally {
      setLoadingSessions(false);
    }
  };

  const handleRevoke = async (id: string) => {
    try {
      await settingsService.revokeSession(id);
      setSessions((prev) => prev.filter((item) => item.id !== id));
      onNotify("success", "Sesi perangkat berhasil diakhiri.");
    } catch (err: unknown) {
      onNotify(
        "error",
        err instanceof Error ? err.message : "Gagal mengakhiri sesi."
      );
    }
  };

  return (
    <>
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
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#181A2A]">
              {lang === "en" ? "Security" : "Keamanan"}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === "en"
                ? "Keep your account secure with the settings below."
                : "Jaga keamanan akun Anda dengan pengaturan berikut."}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 py-1">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#181A2A]">
                {lang === "en" ? "Change Password" : "Ubah Password"}
              </p>
              <p className="text-[11px] text-slate-400">
                {lang === "en"
                  ? "Use a strong and memorable password."
                  : "Gunakan password yang kuat dan mudah diingat."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPassError("");
                setIsPassOpen(true);
              }}
              className="px-4 py-1.5 rounded-full border border-[#7C5CFC] text-[#7C5CFC] hover:bg-[#7C5CFC] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              {lang === "en" ? "Change" : "Ubah"}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 py-1">
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#181A2A]">
                {lang === "en" ? "Login Sessions" : "Sesi Login"}
              </p>
              <p className="text-[11px] text-slate-400">
                {lang === "en"
                  ? "Manage devices connected to your account."
                  : "Kelola perangkat yang terhubung ke akun Anda."}
              </p>
            </div>
            <button
              type="button"
              onClick={openSessionsModal}
              className="px-4 py-1.5 rounded-full border border-[#7C5CFC] text-[#7C5CFC] hover:bg-[#7C5CFC] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              {lang === "en" ? "View Details" : "Lihat Detail"}
            </button>
          </div>
        </div>
      </section>

      {isPassOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ubah Password"
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-extrabold text-[#181A2A]">
              Ubah Password
            </h3>
            {passError && (
              <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {passError}
              </div>
            )}
            <form onSubmit={handleChangePassword} className="mt-4 space-y-3.5">
              <input
                type="password"
                required
                placeholder="Password Saat Ini"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4FD] border border-purple-100 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#6C47FF]"
              />
              <input
                type="password"
                required
                placeholder="Password Baru"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4FD] border border-purple-100 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#6C47FF]"
              />
              <input
                type="password"
                required
                placeholder="Konfirmasi Password Baru"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4FD] border border-purple-100 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#6C47FF]"
              />
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPassOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={passSaving}
                  className="px-4 py-2 rounded-xl bg-[#6C47FF] hover:bg-[#5734E8] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  {passSaving ? "Menyimpan..." : "Simpan Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isSessionsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sesi Login"
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-extrabold text-[#181A2A]">
              Sesi Login Aktif
            </h3>
            <div className="mt-4 space-y-2.5 max-h-72 overflow-y-auto">
              {loadingSessions ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  Memuat daftar sesi...
                </p>
              ) : (
                sessions.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-extrabold text-[#181A2A]">
                        {s.device} · {s.browser}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {s.location || "Perangkat terverifikasi"} ·{" "}
                        {s.lastActive}
                      </p>
                    </div>
                    {s.isCurrent ? (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                        Sesi Ini
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRevoke(s.id)}
                        className="text-[11px] font-bold text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded-full cursor-pointer"
                      >
                        Akhiri
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsSessionsOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#6C47FF] text-white text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}