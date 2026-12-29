import { embedTexts } from "@/lib/agent/llm";
import { RagDocument, SKETCHOO_RAG_DOCUMENTS } from "./knowledgeBase";

export interface RetrievedChunk {
  id: string;
  topic: string;
  content: string;
  suggestions: string[];
  score: number;
}

const STOPWORDS = new Set([
  "yang",
  "dan",
  "di",
  "ke",
  "dari",
  "untuk",
  "pada",
  "dengan",
  "adalah",
  "itu",
  "ini",
  "atau",
  "jika",
  "bisa",
  "ada",
  "apa",
  "bagaimana",
  "gimana",
  "cara",
  "saya",
  "aku",
  "kami",
  "kita",
  "ya",
  "dong",
  "sih",
  "aja",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function buildTermFreq(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const token of tokens) {
    tf.set(token, (tf.get(token) ?? 0) + 1);
  }
  return tf;
}

function computeIdf(docs: RagDocument[]): Map<string, number> {
  const df = new Map<string, number>();
  for (const doc of docs) {
    const uniqueTokens = new Set(
      tokenize(`${doc.topic} ${doc.keywords.join(" ")} ${doc.content}`)
    );
    for (const token of uniqueTokens) {
      df.set(token, (df.get(token) ?? 0) + 1);
    }
  }

  const totalDocs = docs.length;
  const idf = new Map<string, number>();
  for (const [token, count] of df.entries()) {
    idf.set(token, Math.log((totalDocs + 1) / (count + 1)) + 1);
  }
  return idf;
}

const IDF_MAP = computeIdf(SKETCHOO_RAG_DOCUMENTS);

function toTfIdfVector(tokens: string[]): Map<string, number> {
  const tf = buildTermFreq(tokens);
  const vec = new Map<string, number>();
  for (const [token, freq] of tf.entries()) {
    const idf = IDF_MAP.get(token) ?? 1;
    vec.set(token, freq * idf);
  }
  return vec;
}

function cosineSimilarity(
  a: Map<string, number>,
  b: Map<string, number>
): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [k, v] of a.entries()) {
    normA += v * v;
    const bv = b.get(k);
    if (bv !== undefined) {
      dot += v * bv;
    }
  }

  for (const v of b.values()) {
    normB += v * v;
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

const INDEXED_VECTORS = SKETCHOO_RAG_DOCUMENTS.map((doc) => ({
  doc,
  vector: toTfIdfVector(
    tokenize(`${doc.topic} ${doc.keywords.join(" ")} ${doc.content}`)
  ),
}));

const TOP_K = 3;
const MIN_LEXICAL_SCORE = 0.08;
const MIN_SEMANTIC_SCORE = 0.5;
const EMBEDDING_RETRY_MS = 5 * 60_000;

function toChunk(doc: RagDocument, score: number): RetrievedChunk {
  return {
    id: doc.id,
    topic: doc.topic,
    content: doc.content,
    suggestions: doc.suggestions,
    score: Number(score.toFixed(4)),
  };
}

function topChunks(chunks: RetrievedChunk[], minScore: number) {
  return chunks
    .filter((c) => c.score > minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_K);
}

/** Cadangan tanpa API: TF-IDF ditambah kecocokan kata kunci. */
export function retrieveLexical(query: string): RetrievedChunk[] {
  const normalizedQuery = query.toLowerCase().trim();
  const queryVec = toTfIdfVector(tokenize(normalizedQuery));

  return topChunks(
    INDEXED_VECTORS.map(({ doc, vector }) => {
      let score = cosineSimilarity(queryVec, vector);
      for (const kw of doc.keywords) {
        if (normalizedQuery.includes(kw)) score += 0.15;
      }
      return toChunk(doc, score);
    }),
    MIN_LEXICAL_SCORE
  );
}

function cosineDense(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return normA && normB ? dot / Math.sqrt(normA * normB) : 0;
}

// "Vector database mini" (Langkah 3 notebook): dibuat sekali lalu disimpan di memori.
let vectorDb: number[][] | null = null;
let retryEmbeddingAt = 0;

/** Langkah 4-5 notebook: embed pertanyaan, lalu ambil chunk paling mirip. */
export async function retrieve(
  query: string,
  signal: AbortSignal
): Promise<RetrievedChunk[]> {
  if (Date.now() >= retryEmbeddingAt) {
    vectorDb ??= await embedTexts(
      SKETCHOO_RAG_DOCUMENTS.map((doc) => `${doc.topic}: ${doc.content}`),
      signal
    );
    const queryVector = vectorDb && (await embedTexts([query], signal))?.[0];
    if (vectorDb && queryVector) {
      const db = vectorDb;
      return topChunks(
        SKETCHOO_RAG_DOCUMENTS.map((doc, i) =>
          toChunk(doc, cosineDense(queryVector, db[i]))
        ),
        MIN_SEMANTIC_SCORE
      );
    }
    retryEmbeddingAt = Date.now() + EMBEDDING_RETRY_MS;
  }
  return retrieveLexical(query);
}
