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
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** Satu giliran LLM. Melempar error jika Gemini tidak bisa menjawab. */
export async function chatCompletion(
  messages: LlmMessage[],
  tools: ToolDefinition[],
  signal: AbortSignal
): Promise<LlmMessage> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY belum diisi.");
  const data = await postJson(
    `${GEMINI_OPENAI_URL}/chat/completions`,
    apiKey,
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
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  try {
    const data = await postJson(
      `${GEMINI_OPENAI_URL}/embeddings`,
      apiKey,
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
