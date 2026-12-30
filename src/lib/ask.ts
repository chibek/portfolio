/** The longest question the AI is sent. */
export const MAX_QUESTION = 300;

export interface Answer {
  id: string;
  question: string;
  answer: string;
  /** Other words people might use for the same thing. */
  keywords: string;
  /** The part of the page that backs the answer up. */
  href: string;
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

const words = (text: string) => normalize(text).match(/[a-z0-9]+/g) ?? [];

/** One point for a shared stem, two for the exact word. */
function wordScore(query: string, candidates: string[]) {
  let best = 0;
  for (const word of candidates) {
    if (word === query) return 2;
    const isPrefix = query.length >= 3 && word.startsWith(query);
    const isStem = word.length >= 4 && query.startsWith(word);
    if (isPrefix || isStem) best = 1;
  }
  return best;
}

export interface Searchable {
  title: string;
  keywords: string;
  body?: string;
}

/**
 * Ranks items against a free-text question. Words that carry no meaning
 * ("do", "you", "the") are ignored, so a question that only shares those with
 * an item doesn't match it.
 */
export function rank<T extends Searchable>(
  items: T[],
  query: string,
  stopWords: string,
): T[] {
  const ignored = new Set(words(stopWords));
  const all = words(query);
  if (all.length === 0) return items;
  const terms = all.filter((word) => !ignored.has(word));
  if (terms.length === 0) return [];

  return items
    .map((item) => {
      const title = words(item.title).filter((word) => !ignored.has(word));
      const keywords = words(item.keywords);
      const body = words(item.body ?? "").filter((word) => !ignored.has(word));
      let score = 0;
      for (const term of terms) {
        score += Math.max(
          wordScore(term, keywords) * 3,
          wordScore(term, title) * 2,
          wordScore(term, body),
        );
      }
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
