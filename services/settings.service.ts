import {
  LoginSessionItem,
  UserPreferences,
  UserProfile,
} from "../app/admin/pengaturan/types/settings";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

function getAuthHeaders(): HeadersInit {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export const settingsService = {
  async getProfile(): Promise<UserProfile | null> {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!res.ok) return null;

    const raw = await res.json();
    const u = raw?.data?.user ?? raw?.data ?? raw?.user ?? raw;
    if (!u) return null;

    return {
      name: u.name || u.nama || u.fullName || "Administrator",
      email: u.email || "",
      role: u.role || "Guru",
      avatarUrl: u.avatarUrl || u.avatar_url,
    };
  },

  async updateProfile(payload: {
    name: string;
    email: string;
  }): Promise<UserProfile> {
    const res = await fetch(`${API_BASE_URL}/users/me`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.message || "Gagal memperbarui profil akun.");
    }
    const u = data?.data ?? data ?? {};
    return {
      name: u.name ?? payload.name,
      email: u.email ?? payload.email,
      role: u.role ?? "Guru",
      avatarUrl: u.avatarUrl ?? u.avatar_url,
    };
  },

  async getPreferences(): Promise<Partial<UserPreferences> | null> {
    const res = await fetch(`${API_BASE_URL}/users/me/settings`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!res.ok) return null;

    const raw = await res.json();
    return raw?.data ?? raw ?? null;
  },

  async updatePreferences(
    payload: Partial<UserPreferences>
  ): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/users/me/settings`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => null);
      throw new Error(
        errData?.message || "Gagal menyimpan perubahan pengaturan ke database."
      );
    }
  },

  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/auth/change-password`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.message || "Gagal mengubah kata sandi.");
    }
  },

  async getSessions(): Promise<LoginSessionItem[]> {
    const res = await fetch(`${API_BASE_URL}/auth/sessions`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!res.ok) return [];

    const raw = await res.json();
    const list = raw?.data ?? raw?.sessions ?? raw;
    return Array.isArray(list) ? list : [];
  },

  async revokeSession(sessionId: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/auth/sessions/${sessionId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      throw new Error("Gagal mengakhiri sesi perangkat.");
    }
  },
};