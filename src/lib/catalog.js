import { lazy } from 'react';
import metas from 'virtual:mdx-meta';
import { DOMAINS } from '../content/domains.js';

const bodies = import.meta.glob('../content/**/*.mdx');
let rawSources;
const loadSources = () => (rawSources ||= import('virtual:mdx-raw').then((m) => m.default));

const LEVEL_ORDER = { Core: 0, Intermediate: 1, Advanced: 2 };

export const topics = Object.entries(metas)
  .map(([path, metaExport]) => {
    const m = path.match(/content\/([^/]+)\/([^/]+)\.mdx$/);
    if (!m) return null;
    const [, domain, slug] = m;
    const meta = metaExport || {};
    return {
      domain,
      slug,
      key: `${domain}/${slug}`,
      path,
      Component: lazy(bodies[path]),
      preload: bodies[path],
      title: meta.title || slug,
      summary: meta.summary || '',
      level: meta.level || 'Core',
      tags: meta.tags || [],
      order: meta.order ?? 99,
    };
  })
  .filter((t) => t && bodies[t.path])
  .filter((t) => DOMAINS.some((d) => d.id === t.domain))
  .sort((a, b) => {
    const da = DOMAINS.findIndex((d) => d.id === a.domain);
    const db = DOMAINS.findIndex((d) => d.id === b.domain);
    return da - db || a.order - b.order || (LEVEL_ORDER[a.level] ?? 0) - (LEVEL_ORDER[b.level] ?? 0) || a.title.localeCompare(b.title);
  });

export const domains = DOMAINS.map((d, i) => ({
  ...d,
  index: i + 1,
  number: String(i + 1).padStart(2, '0'),
  topics: topics.filter((t) => t.domain === d.id),
}));

export const findDomain = (id) => domains.find((d) => d.id === id);
export const findTopic = (domain, slug) => topics.find((t) => t.domain === domain && t.slug === slug);
export const topicHref = (t) => `/${t.domain}/${t.slug}`;

const rawCache = new Map();
export function loadRaw(topic) {
  if (!rawCache.has(topic.key)) rawCache.set(topic.key, loadSources().then((all) => all[topic.path] || ''));
  return rawCache.get(topic.key);
}

let allRaw;
export function loadAllRaw() {
  if (!allRaw) {
    allRaw = Promise.all(topics.map(async (t) => ({ topic: t, raw: await loadRaw(t) })));
  }
  return allRaw;
}
