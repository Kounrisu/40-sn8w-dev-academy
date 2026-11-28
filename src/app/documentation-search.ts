import { documentationIndex } from './documentation-index.generated';

const sections = documentationIndex.map((entry) => ({
  entry,
  title: entry.title.toLowerCase(),
  page: entry.page.toLowerCase(),
  body: entry.text.toLowerCase(),
}));

export function searchDocumentation(query: string) {
  const phrase = query.trim().toLowerCase();
  const words = phrase.match(/[\p{L}\p{N}_]+/gu) ?? [];
  if (!words.length) return [];

  return sections
    .flatMap(({ entry, title, page, body }) => {
      let score = 0;
      for (const word of words) {
        if (title.includes(word)) score += 5;
        else if (page.includes(word)) score += 3;
        else if (body.includes(word)) score += 1;
        else return [];
      }
      if (title.includes(phrase)) score += 10;
      if (body.includes(phrase)) score += 2;
      return [{ entry, score }];
    })
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry)
    .slice(0, 8);
}
