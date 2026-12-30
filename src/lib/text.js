// Mirrors github-slugger (used by rehype-slug) closely enough for in-page links.
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s/g, '-');
}

// Strips MDX/markdown syntax for search snippets and word counts.
export function plainText(md) {
  return md
    .replace(/^export const meta[\s\S]*?^};?\s*$/m, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Extracts <QA q="..."> blocks from raw MDX for the drill.
export function parseCards(topic, raw) {
  const cards = [];
  const re = /<QA\s+q="([^"]+)"\s*>([\s\S]*?)<\/QA>/g;
  let m;
  let n = 0;
  while ((m = re.exec(raw))) {
    n += 1;
    cards.push({ id: `${topic.key}#${slugify(m[1])}`, n, topic, q: m[1], a: m[2].trim() });
  }
  return cards;
}

// Splits raw MDX into searchable sections.
export function sections(topic, raw) {
  const body = raw.replace(/^export const meta[\s\S]*?^};?\s*$/m, '');
  const out = [{ topic, heading: topic.title, id: '', text: `${topic.summary} ${topic.tags.join(' ')}`, kind: 'topic' }];
  const qaRe = /<QA\s+q="([^"]+)"\s*>([\s\S]*?)<\/QA>/g;
  let m;
  while ((m = qaRe.exec(body))) {
    out.push({ topic, heading: m[1], id: slugify(m[1]), text: plainText(m[2]), kind: 'question' });
  }
  const noQa = body.replace(qaRe, ' ');
  const parts = noQa.split(/^##\s+/m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
    out.push({ topic, heading, id: slugify(heading), text: plainText(nl === -1 ? '' : part.slice(nl)), kind: 'section' });
  }
  return out;
}
