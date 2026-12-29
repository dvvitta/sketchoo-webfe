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
          headers: {
            "Content-Type": "application/json",
            "X-App-Portal": "web",
          },
          body: JSON.stringify({ refresh_token: refreshToken }),
        });
        if (!res.ok) return null;
        const json = await res.json().catch(() => null);
        const payload = json?.data ?? json;
        if (payload?.access_token) {
          const role = String(payload?.user?.role || "")
            .toLowerCase()
            .replace(/[^a-z]/g, "");
          if (role && role !== "admin" && role !== "superadmin") {
            localStorage.removeItem("auth_token");
            localStorage.removeItem("refresh_token");
            localStorage.removeItem("user_name");
            localStorage.removeItem("user_role");
            return null;
          }
          localStorage.setItem("auth_token", payload.access_token);
          if (payload.refresh_token) {
            localStorage.setItem("refresh_token", payload.refresh_token);
          }
          if (role === "admin" || role === "superadmin") {
            localStorage.setItem("user_role", role);
          }
          if (payload?.user?.name) {
            localStorage.setItem("user_name", payload.user.name);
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

// Backend URL default mengarah ke production backend rnd1 jika env tidak diset
function getBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL || "https://api.strkom.id/api/v1"
  ).replace(/\/+$/, "");
}

/** Fetch ke route internal Next.js (mis. /api/chat) dengan token guru. */
export async function fetchWithAuth(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const execute = (token: string | null) =>
    fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

  const response = await execute(localStorage.getItem("auth_token"));
  if (response.status !== 401) return response;
  const newToken = await tryRefreshToken(getBaseUrl());
  return newToken ? execute(newToken) : response;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const baseUrl = getBaseUrl();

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
