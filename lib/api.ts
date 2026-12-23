// lib/api.ts
let refreshPromise: Promise<string | null> | null = null;

async function tryRefreshToken(baseUrl: string): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const refreshToken = localStorage.getItem("refresh_token");
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch(`${baseUrl}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: refreshToken }),
        });
        if (!res.ok) return null;
        const json = await res.json().catch(() => null);
        const payload = json?.data ?? json;
        if (payload?.access_token) {
          localStorage.setItem("auth_token", payload.access_token);
          if (payload.refresh_token) {
            localStorage.setItem("refresh_token", payload.refresh_token);
          }
          return payload.access_token as string;
        }
        return null;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }
  return refreshPromise;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // Backend URL default mengarah ke production backend rnd1 jika env tidak diset
  const rawBaseUrl =
    process.env.NEXT_PUBLIC_API_URL || "https://api.strkom.id/api/v1";
  const baseUrl = rawBaseUrl.replace(/\/+$/, "");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

  const formattedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  const execute = (activeToken: string | null) =>
    fetch(`${baseUrl}${formattedEndpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(activeToken ? { Authorization: `Bearer ${activeToken}` } : {}),
        ...options.headers,
      },
    });

  let response = await execute(token);

  if (
    response.status === 401 &&
    !formattedEndpoint.startsWith("/auth/") &&
    token
  ) {
    const newToken = await tryRefreshToken(baseUrl);
    if (newToken) {
      response = await execute(newToken);
    }
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Backend membungkus error dalam { error: { message, code, details } }
    const errorMessage =
      data?.error?.message ||
      data?.message ||
      "Terjadi kesalahan pada server.";
    throw new Error(
      Array.isArray(errorMessage) ? errorMessage.join(", ") : errorMessage
    );
  }

  return data as T;
}
