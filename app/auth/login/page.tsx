"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";

interface AuthUser {
  name?: string;
  nama?: string;
  role?: string;
}

interface AuthPayload {
  access_token?: string;
  refresh_token?: string;
  user?: AuthUser;
  data?: {
    access_token?: string;
    refresh_token?: string;
    user?: AuthUser;
  };
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    // --- BYPASS SEMENTARA UNTUK TESTING SUPER ADMIN ---
    if (email.trim().toLowerCase() === "superadmin@gmail.com") {
      localStorage.setItem("auth_token", "dummy-superadmin-token");
      localStorage.setItem("user_name", "Superadmin");
      localStorage.setItem("user_role", "superadmin");
      router.push("/superadmin/dashboard");
      return;
    }
    // ------------------------------------------------

    try {
      const response = await authService.login({
        email,
        password,
      });

      const rawResponse = response as unknown as AuthPayload;
      const payload = rawResponse.data ?? rawResponse;
      const userObj = payload.user ?? {};

      // Simpan token dan profil ke localStorage
      if (payload.access_token) {
        localStorage.setItem("auth_token", payload.access_token);
      }
      if (payload.refresh_token) {
        localStorage.setItem("refresh_token", payload.refresh_token);
      }
      localStorage.setItem("user_name", userObj.name || userObj.nama || "Administrator");
      localStorage.setItem("user_role", userObj.role || "admin");

      // Normalisasi role (mendukung "superadmin", "SUPER_ADMIN", "Super Admin")
      const normalizedRole = String(userObj.role || "")
        .toLowerCase()
        .replace(/[^a-z]/g, "");

      if (normalizedRole === "superadmin") {
        router.push("/superadmin/dashboard");
      } else {
        router.push("/admin/dashboard");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Gagal masuk. Periksa kembali email dan kata sandi Anda.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#F1F2F8] text-[#111827] flex items-center justify-center p-3 sm:p-6 lg:p-10">
      {/* Main Rounded Card Container (Matching Reference Layout) */}
      <div className="relative w-full max-w-[1040px] bg-white rounded-[28px] sm:rounded-[34px] p-4 sm:p-6 lg:p-7 shadow-[0_24px_70px_rgba(23,21,43,0.08)] border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Subtle Corner Lavender Accent Glow (Top Right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#5B5CF6]/15 blur-3xl"
        />

        {/* Left Indigo Card with Headline + 3D Character */}
        <section className="relative lg:col-span-6 rounded-[24px] bg-gradient-to-br from-[#7B5BFF] to-[#5B3DF5] text-white p-7 sm:p-9 lg:p-10 flex flex-col justify-between overflow-hidden min-h-[420px] sm:min-h-[500px]">
          <div className="space-y-3 relative z-10 max-w-sm">
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-[1.18] tracking-tight">
              Kelola kelas lebih mudah lewat satu dashboard
            </h1>
            <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
              Pantau aktivitas siswa, bagikan kode kelas, dan atur portal
              belajar SKETCHOO dengan rapi.
            </p>
          </div>

          <div className="relative z-10 mt-6 -mx-4 -mb-6 sm:-mb-8 flex justify-center">
            <Image
              src="/login-character.svg"
              alt="Ilustrasi karakter 3D admin SKETCHOO di meja kerja"
              width={560}
              height={360}
              priority
              className="w-full max-w-[440px] h-auto object-contain"
            />
          </div>
        </section>

        {/* Right Form Panel */}
        <section className="relative z-10 lg:col-span-6 flex flex-col justify-between py-4 px-2 sm:px-6 lg:px-8">
          {/* Top Back Link */}
          <div className="flex justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#6C47FF] transition-colors"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Kembali ke Beranda</span>
            </Link>
          </div>

          {/* Centered Form Content */}
          <div className="w-full max-w-[360px] mx-auto my-auto py-6">
            {/* Logo & Heading Centered */}
            <div className="flex flex-col items-center text-center mb-7">
              <Link href="/" className="mb-3">
                <Image
                  src="/logo.png"
                  alt="Logo SKETCHOO"
                  width={180}
                  height={115}
                  priority
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </Link>
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#111827] tracking-tight">
                Selamat Datang Kembali
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Silakan masuk ke akun portal sekolah Anda
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label htmlFor="login-email" className="sr-only">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F6F4FD] border border-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#6C47FF] focus:ring-2 focus:ring-[#6C47FF]/15 transition-colors font-medium"
                />
              </div>

              <div className="relative flex items-center">
                <label htmlFor="login-password" className="sr-only">
                  Kata Sandi
                </label>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-4 pr-11 py-3.5 rounded-xl bg-[#F6F4FD] border border-transparent text-sm text-[#111827] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#6C47FF] focus:ring-2 focus:ring-[#6C47FF]/15 transition-colors font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute right-3.5 text-slate-400 hover:text-[#6C47FF] transition-colors p-0.5 cursor-pointer"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 py-3.5 px-6 rounded-xl bg-[#6C47FF] hover:bg-[#5734E8] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-purple-500/20"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Memproses...</span>
                  </>
                ) : (
                  <span>Masuk</span>
                )}
              </button>
            </form>

            {/* Bottom Divider Note */}
            <div className="mt-6 flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex-1 h-px bg-slate-200" />
              <span>Akses Portal Sekolah</span>
              <span className="flex-1 h-px bg-slate-200" />
            </div>

            <p className="mt-3 text-center text-xs text-slate-500 leading-relaxed">
              Siswa masuk lewat aplikasi Android <strong className="text-[#111827]">SKETCHOO</strong> menggunakan kode kelas dari guru.
            </p>
          </div>

          <div className="text-center lg:text-right text-[11px] text-slate-400">
            &copy; 2026 SKETCHOO
          </div>
        </section>
      </div>
    </main>
  );
}