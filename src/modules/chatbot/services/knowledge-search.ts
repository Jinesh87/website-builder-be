import { prisma } from "../../../config/prisma.js";

export type FoundPiece = { source: string; title: string; url: string | null; content: string; score: number };

type IndexedPiece = Omit<FoundPiece, "score"> & { vector: Float32Array; norm: number };
type SiteIndex = { stamp: string; pieces: IndexedPiece[] };

/** Sites whose vectors stay in memory; each is at most a few MB. */
const MAX_CACHED_SITES = 100;
/** Below this similarity a piece is unrelated to the question. */
const MIN_SCORE = 0.2;

const cache = new Map<string, SiteIndex>();

function norm(vector: ArrayLike<number>): number {
  let sum = 0;
  for (let index = 0; index < vector.length; index += 1) sum += vector[index] * vector[index];
  return Math.sqrt(sum) || 1;
}

export function cosine(a: ArrayLike<number>, aNorm: number, b: ArrayLike<number>, bNorm: number): number {
  const length = Math.min(a.length, b.length);
  let dot = 0;
  for (let index = 0; index < length; index += 1) dot += a[index] * b[index];
  return dot / (aNorm * bNorm);
}

async function loadIndex(websiteId: string, stamp: string): Promise<SiteIndex> {
  const cached = cache.get(websiteId);
  if (cached && cached.stamp === stamp) {
    // Re-insert so the map order tracks recent use.
    cache.delete(websiteId);
    cache.set(websiteId, cached);
    return cached;
  }
  const rows = await prisma.chatbotKnowledgeChunk.findMany({
    where: { websiteId },
    select: { source: true, title: true, url: true, content: true, embedding: true },
  });
  const index: SiteIndex = {
    stamp,
    pieces: rows.map((row) => {
      const vector = Float32Array.from(row.embedding);
      return { source: row.source, title: row.title, url: row.url, content: row.content, vector, norm: norm(vector) };
    }),
  };
  cache.delete(websiteId);
  cache.set(websiteId, index);
  while (cache.size > MAX_CACHED_SITES) cache.delete(cache.keys().next().value as string);
  return index;
}

/**
 * The business card plus the pieces most similar to the question.
 * `stamp` changes whenever the knowledge is rebuilt, which refreshes the cached vectors.
 */
export async function searchKnowledge(websiteId: string, stamp: string, question: number[], limit = 5): Promise<FoundPiece[]> {
  const index = await loadIndex(websiteId, stamp);
  const questionNorm = norm(question);
  const business = index.pieces.filter((piece) => piece.source === "BUSINESS");
  const ranked = index.pieces
    .filter((piece) => piece.source !== "BUSINESS")
    .map((piece) => ({ piece, score: cosine(piece.vector, piece.norm, question, questionNorm) }))
    .filter((item) => item.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  const strip = ({ source, title, url, content }: IndexedPiece, score: number): FoundPiece => ({ source, title, url, content, score });
  return [...business.map((piece) => strip(piece, 1)), ...ranked.map((item) => strip(item.piece, item.score))];
}

export function forgetKnowledgeIndex(websiteId: string): void {
  cache.delete(websiteId);
}
