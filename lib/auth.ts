"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

export type WebPortalRole = "admin" | "superadmin";
export type NormalizedRole = "superadmin" | "admin" | "user" | "";

export function normalizeRole(role?: string | null): NormalizedRole {
  const cleaned = String(role || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  if (cleaned === "superadmin") return "superadmin";
  if (cleaned === "admin") return "admin";
  if (cleaned === "user") return "user";
  return "";
}

export function getPortalHomePath(role: NormalizedRole): string {
  if (role === "superadmin") return "/superadmin/dashboard";
  if (role === "admin") return "/admin/dashboard";
  return "/auth/login";
}

export function saveWebSession(params: {
  accessToken?: string | null;
  refreshToken?: string | null;
  userName?: string | null;
  role: WebPortalRole;
}) {
  if (typeof window === "undefined") return;
  if (params.accessToken) {
    localStorage.setItem("auth_token", params.accessToken);
  }
  if (params.refreshToken) {
    localStorage.setItem("refresh_token", params.refreshToken);
  }
  localStorage.setItem("user_name", params.userName || "Administrator");
  localStorage.setItem("user_role", params.role);
}

export function clearWebSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("auth_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user_name");
  localStorage.removeItem("user_role");
}

interface MeResponse {
  user?: {
    name?: string | null;
    role?: string | null;
  };
}

/**
 * Memastikan halaman portal web hanya dapat diakses oleh role yang sesuai
 * (`admin` untuk `/admin/*`, `superadmin` untuk `/superadmin/*`).
 */
export function usePortalAuthGuard(requiredRole: WebPortalRole) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    const token =
      typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    const storedRole =
      typeof window !== "undefined"
        ? normalizeRole(localStorage.getItem("user_role"))
        : "";

    if (!token) {
      clearWebSession();
      router.replace("/auth/login");
      return () => {
        active = false;
      };
    }

    if (storedRole !== requiredRole) {
      if (storedRole === "admin" || storedRole === "superadmin") {
        router.replace(getPortalHomePath(storedRole));
      } else {
        clearWebSession();
        router.replace("/auth/login");
      }
      return () => {
        active = false;
      };
    }

    queueMicrotask(() => {
      if (active) setIsAuthorized(true);
    });

    // Verifikasi ulang role dari server agar manipulasi localStorage tidak berlaku.
    apiFetch<MeResponse>("/users/me")
      .then((res) => {
        if (!active || !res?.user) return;
        const serverRole = normalizeRole(res.user.role);
        if (res.user.name) {
          localStorage.setItem("user_name", res.user.name);
        }
        if (serverRole === "admin" || serverRole === "superadmin") {
          localStorage.setItem("user_role", serverRole);
        }
        if (serverRole !== requiredRole) {
          setIsAuthorized(false);
          if (serverRole === "admin" || serverRole === "superadmin") {
            router.replace(getPortalHomePath(serverRole));
          } else {
            clearWebSession();
            router.replace("/auth/login");
          }
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        const msg = err instanceof Error ? err.message.toLowerCase() : "";
        if (
          msg.includes("token") ||
          msg.includes("unauthorized") ||
          msg.includes("unauthenticated") ||
          msg.includes("akses")
        ) {
          setIsAuthorized(false);
          clearWebSession();
          router.replace("/auth/login");
        }
      });

    return () => {
      active = false;
    };
  }, [router, requiredRole]);

  return { isAuthorized };
}
