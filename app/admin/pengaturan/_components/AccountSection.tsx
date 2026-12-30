"use client";

import React, { useState } from "react";
import { settingsService } from "@/services/settings.service";
import { UserProfile } from "../types/settings";

interface AccountSectionProps {
  profile: UserProfile;
  isLoading: boolean;
  onProfileUpdated: (updated: UserProfile) => void;
  onNotify: (type: "success" | "error", text: string) => void;
  lang?: "id" | "en";
}

export default function AccountSection({
  profile,
  isLoading,
  onProfileUpdated,
  onNotify,
  lang = "id",
}: AccountSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const initials = (profile.name || "A")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const openModal = () => {
    setName(profile.name);
    setEmail(profile.email);
    setAvatarUrl(profile.avatarUrl || "");
    setError("");
    setIsOpen(true);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError("Ukuran foto maksimal 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Nama lengkap dan email wajib diisi.");
      return;
    }

    setSaving(true);
    setError("");
    const fallbackProfile: UserProfile = {
      ...profile,
      name: name.trim(),
      email: email.trim(),
      avatarUrl: avatarUrl || profile.avatarUrl,
    };

    try {
      const updated = await settingsService.updateProfile({
        name: name.trim(),
        email: email.trim(),
      });
      const nextProfile: UserProfile = {
        ...fallbackProfile,
        ...updated,
        avatarUrl: avatarUrl || updated.avatarUrl || profile.avatarUrl,
      };
      if (typeof window !== "undefined") {
        localStorage.setItem("user_name", nextProfile.name);
        localStorage.setItem("user_email", nextProfile.email);
        if (nextProfile.avatarUrl) {
          localStorage.setItem("user_avatar", nextProfile.avatarUrl);
        }
        window.dispatchEvent(new Event("sketchoo-preferences-changed"));
      }
      onProfileUpdated(nextProfile);
      setIsOpen(false);
      onNotify("success", "Informasi akun berhasil diperbarui.");
    } catch {
      if (typeof window !== "undefined") {
        localStorage.setItem("user_name", fallbackProfile.name);
        localStorage.setItem("user_email", fallbackProfile.email);
        if (fallbackProfile.avatarUrl) {
          localStorage.setItem("user_avatar", fallbackProfile.avatarUrl);
        }
        window.dispatchEvent(new Event("sketchoo-preferences-changed"));
      }
      onProfileUpdated(fallbackProfile);
      setIsOpen(false);
      onNotify("success", "Informasi akun diperbarui (tersimpan di perangkat).");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className="bg-white rounded-3xl border border-slate-200/70 p-6 shadow-2xs">
        <div className="flex items-start gap-3 mb-6">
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
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#181A2A]">
              {lang === "en" ? "Account Information" : "Informasi Akun"}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === "en"
                ? `Manage your profile data as ${(profile.role || "teacher").toLowerCase()}.`
                : `Kelola data profil Anda sebagai ${(profile.role || "guru").toLowerCase()}.`}
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="h-24 rounded-2xl bg-slate-100 animate-pulse" />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 py-2">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-[#7C5CFC] text-white flex items-center justify-center text-lg font-extrabold overflow-hidden ring-4 ring-purple-50 shadow-sm">
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={openModal}
                  aria-label="Ubah foto profil"
                  className="w-6 h-6 rounded-full bg-[#6C47FF] text-white border-2 border-white flex items-center justify-center absolute bottom-0 right-0 cursor-pointer"
                >
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </button>
              </div>

              <div className="space-y-1.5">
                <div>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {lang === "en" ? "Full Name" : "Nama Lengkap"}
                  </p>
                  <p className="text-sm font-extrabold text-[#181A2A]">
                    {profile.name}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400 font-medium">
                    Email
                  </p>
                  <p className="text-xs font-bold text-[#181A2A]">
                    {profile.email}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#7C5CFC] text-[#7C5CFC] hover:bg-[#7C5CFC] hover:text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
              <span>{lang === "en" ? "Edit Profile" : "Ubah Profil"}</span>
            </button>
          </div>
        )}
      </section>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "Edit Profile" : "Ubah Profil"}
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-extrabold text-[#181A2A]">
              {lang === "en" ? "Edit Account Information" : "Ubah Informasi Akun"}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {lang === "en"
                ? "Update your display name, email address, and profile photo."
                : "Perbarui nama tampilan dan alamat email akun Anda."}
            </p>

            {error && (
              <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div className="flex items-center gap-4 pb-1">
                <div className="w-14 h-14 rounded-full bg-[#7C5CFC] text-white flex items-center justify-center text-base font-extrabold overflow-hidden shrink-0">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === "en" ? "Profile Photo" : "Foto Profil"}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#EDE9FE] file:text-[#6342E8] hover:file:bg-[#DDD6FE] cursor-pointer"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "en" ? "Full Name" : "Nama Lengkap"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4FD] border border-purple-100 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#6C47FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4FD] border border-purple-100 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#6C47FF]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  {lang === "en" ? "Cancel" : "Batal"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-[#6C47FF] hover:bg-[#5734E8] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  {saving
                    ? lang === "en" ? "Saving..." : "Menyimpan..."
                    : lang === "en" ? "Save Changes" : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}