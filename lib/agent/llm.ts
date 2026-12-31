// Klien Gemini untuk agent (server only), lewat endpoint OpenAI-compatible
// sehingga format pesannya sama dengan Langkah 7 di notebook RAG.

export interface ToolCall {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
}

export interface LlmMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string | null;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
}

export interface ToolDefinition {
  type: "function";
  function: {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
  };
}

const GEMINI_OPENAI_URL =
  "https://generativelanguage.googleapis.com/v1beta/openai";
const REQUEST_TIMEOUT_MS = 25_000;
const KEY_COOLDOWN_MS = 60_000;
const keyCooldownUntil = new Map<string, number>();

function resolveGeminiApiKeys(): string[] {
  const rawValues = [
    process.env.GEMINI_API_KEY,
    process.env.GEMINI_API_KEYS,
    ...Array.from({ length: 10 }, (_, idx) => process.env[`GEMINI_API_KEY_${idx + 1}`]),
  ];
  const seen = new Set<string>();
  const keys: string[] = [];
  for (const raw of rawValues) {
    if (!raw) continue;
    for (const part of raw.split(/[\s,;]+/)) {
      const clean = part.trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        keys.push(clean);
      }
    }
  }
  return keys;
}

function orderedGeminiApiKeys(): string[] {
  const keys = resolveGeminiApiKeys();
  if (keys.length <= 1) return keys;
  const now = Date.now();
  const active = keys.filter((k) => (keyCooldownUntil.get(k) ?? 0) <= now);
  const cooled = keys.filter((k) => (keyCooldownUntil.get(k) ?? 0) > now);
  return [...active, ...cooled];
}

function shouldRetryWithNextKey(status: number): boolean {
  return status === 400 || status === 401 || status === 403 || status === 429 || status >= 500;
}

class HttpStatusError extends Error {
  constructor(public readonly status: number) {
    super(`HTTP ${status}`);
  }
}

async function postJson(
  url: string,
  apiKey: string,
  body: unknown,
  signal: AbortSignal
) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
  });
  if (!res.ok) throw new HttpStatusError(res.status);
  return res.json();
}

async function postJsonWithFallback(
  url: string,
  body: unknown,
  signal: AbortSignal
) {
  const keys = orderedGeminiApiKeys();
  if (keys.length === 0) {
    throw new Error("GEMINI_API_KEY belum diisi.");
  }

  let lastError: unknown;
  for (let i = 0; i < keys.length; i++) {
    const apiKey = keys[i]!;
    try {
      const result = await postJson(url, apiKey, body, signal);
      keyCooldownUntil.delete(apiKey);
      return result;
    } catch (err) {
      lastError = err;
      if (signal.aborted) throw err;
      const canRetry =
        i < keys.length - 1 &&
        (!(err instanceof HttpStatusError) || shouldRetryWithNextKey(err.status));
      if (canRetry) {
        keyCooldownUntil.set(apiKey, Date.now() + KEY_COOLDOWN_MS);
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

/** Satu giliran LLM. Melempar error jika Gemini tidak bisa menjawab. */
export async function chatCompletion(
  messages: LlmMessage[],
  tools: ToolDefinition[],
  signal: AbortSignal
): Promise<LlmMessage> {
  const data = await postJsonWithFallback(
    `${GEMINI_OPENAI_URL}/chat/completions`,
    {
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      messages,
      tools,
      temperature: 0.2,
    },
    signal
  );
  const message = data?.choices?.[0]?.message as LlmMessage | undefined;
  if (!message?.tool_calls?.length && !message?.content?.trim()) {
    throw new Error("Jawaban Gemini kosong.");
  }
  return message;
}

/** Langkah 2 & 4 notebook: teks menjadi vektor. Null jika tidak tersedia. */
export async function embedTexts(
  texts: string[],
  signal: AbortSignal
): Promise<number[][] | null> {
  if (resolveGeminiApiKeys().length === 0) return null;
  try {
    const data = await postJsonWithFallback(
      `${GEMINI_OPENAI_URL}/embeddings`,
      {
        model: process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-001",
        input: texts,
      },
      signal
    );
    const vectors = (data?.data ?? []).map(
      (item: { embedding: number[] }) => item.embedding
    );
    return vectors.length === texts.length ? vectors : null;
  } catch (err) {
    console.warn(
      "[chat] embedding gagal, memakai TF-IDF:",
      err instanceof Error ? err.message : err
    );
    return null;
  }
}
