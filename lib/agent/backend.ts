// Akses backend atas nama guru yang sedang login (server only).

const BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://api.strkom.id/api/v1"
).replace(/\/+$/, "");

export class BackendError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

export type BackendGet = <T>(path: string) => Promise<T>;

export function createBackendGet(token: string, signal: AbortSignal): BackendGet {
  return async <T>(path: string) => {
    let res: Response;
    try {
      res = await fetch(`${BASE_URL}${path}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
        signal: AbortSignal.any([signal, AbortSignal.timeout(15_000)]),
      });
    } catch {
      throw new BackendError("Server SKETCHOO tidak dapat dihubungi.", 503);
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const message = data?.error?.message || data?.message;
      throw new BackendError(
        (Array.isArray(message) ? message.join(", ") : message) ||
          "Terjadi kesalahan pada server.",
        res.status
      );
    }
    return data as T;
  };
}

/** Role diambil dari backend, bukan dari body request atau localStorage. */
export async function requireAdminGuru(get: BackendGet): Promise<void> {
  const me = await get<{ user?: { role?: string | null } }>("/users/me");
  const role = String(me?.user?.role ?? "").toLowerCase();
  if (role !== "admin") {
    throw new BackendError("Chatbot ini khusus untuk Admin Guru.", 403);
  }
}
