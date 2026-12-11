export type SearchEntry = {
  title: string;
  description?: string;
  category: string;
  href: string;
  area?: string;
  keywords?: string;
};

function normalize(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function searchContent<T extends SearchEntry>(entries: readonly T[], query: string): T[] {
  const phrase = normalize(query);
  if (!phrase) return query.trim() ? [] : [...entries];
  const terms = phrase.split(/\s+/);

  return entries.flatMap((entry) => {
    const title = normalize(entry.title);
    const category = normalize(entry.category);
    const description = normalize(entry.description ?? "");
    const keywords = normalize(entry.keywords ?? "");
    const fields = [
      { text: title, score: 12 },
      { text: category, score: 6 },
      { text: description, score: 3 },
      { text: keywords, score: 1 },
    ];
    const scores = terms.map((term) => fields.find((field) => field.text.includes(term))?.score ?? 0);
    if (scores.some((score) => score === 0)) return [];
    return [{ entry, score: scores.reduce((sum, score) => sum + score, title.includes(phrase) ? 16 : 0) }];
  }).sort((a, b) => b.score - a.score).map(({ entry }) => entry);
}
