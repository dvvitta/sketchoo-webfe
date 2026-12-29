import { NextRequest, NextResponse } from "next/server";
import { runAgent } from "@/lib/agent/agent";
import {
  BackendError,
  createBackendGet,
  requireAdminGuru,
} from "@/lib/agent/backend";

const MAX_HISTORY = 12;
const MAX_MESSAGE_LENGTH = 2000;
// Di bawah batas 60 detik proxy_read_timeout bawaan Nginx.
const TOTAL_TIMEOUT_MS = 55_000;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function parseMessages(body: unknown): ChatMessage[] {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (m): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim() !== ""
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_LENGTH),
    }));
}

export async function POST(req: NextRequest) {
  const token = req.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) {
    return NextResponse.json(
      { error: "Silakan login sebagai Admin Guru." },
      { status: 401 }
    );
  }

  try {
    const signal = AbortSignal.any([
      req.signal,
      AbortSignal.timeout(TOTAL_TIMEOUT_MS),
    ]);
    const get = createBackendGet(token, signal);
    await requireAdminGuru(get);

    const messages = parseMessages(await req.json().catch(() => null));
    if (messages[messages.length - 1]?.role !== "user") {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    return NextResponse.json(await runAgent(messages, { get, signal }));
  } catch (err) {
    if (err instanceof BackendError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("[chat] gagal:", err);
    return NextResponse.json(
      { error: "Gagal memproses pesan chatbot." },
      { status: 500 }
    );
  }
}
