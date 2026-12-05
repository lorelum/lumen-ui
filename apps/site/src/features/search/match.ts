import type { SearchDocument } from "./types";

function normalize(text: string) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/(\p{Script=Han})(?=[a-z0-9])|([a-z0-9])(?=\p{Script=Han})/gu, "$1$2 ")
    .trim();
}

export function matchSearchDocuments(
  documents: readonly SearchDocument[],
  query: string,
  limit = 16,
): SearchDocument[] {
  const phrase = normalize(query);
  if (!phrase) return [];

  const tokens = phrase.split(" ");
  return documents
    .flatMap((document) => {
      const title = normalize(document.title);
      const slug = normalize(document.url.replace(/^(?:\/en)?\/docs(?:\/|$)/, ""));
      const headings = document.headings.map(normalize);
      const description = normalize(document.description);
      const searchText = normalize(document.searchText);
      let score = 0;
      for (const token of tokens) {
        if (title.includes(token)) score += 5;
        else if (slug.includes(token)) score += 4;
        else if (headings.some((heading) => heading.includes(token))) score += 3;
        else if (description.includes(token)) score += 2;
        else if (searchText.includes(token)) score += 1;
        else return [];
      }
      const titleRank = title === phrase ? 2 : title.startsWith(phrase) ? 1 : 0;
      return [{ document, titleRank, score }];
    })
    .sort((a, b) => b.titleRank - a.titleRank || b.score - a.score)
    .slice(0, limit)
    .map(({ document }) => document);
}
