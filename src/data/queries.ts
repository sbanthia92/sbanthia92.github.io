import { getCollection, type CollectionEntry } from 'astro:content';

export const getProjects = async () =>
  (await getCollection('projects', (p) => !p.data.draft)).sort((a, b) => a.data.order - b.data.order);

export const getExperience = async () =>
  (await getCollection('experience', (e) => !e.data.draft)).sort((a, b) => b.data.start.localeCompare(a.data.start));

export const getArticles = async () =>
  (await getCollection('articles', (a) => !a.data.draft)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

// "Dec 31, 2026 · 4 min read"
export const articleMeta = (a: CollectionEntry<'articles'>) => {
  const date = a.data.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const minutes = Math.max(1, Math.round((a.body ?? '').split(/\s+/).length / 220));
  return `${date} · ${minutes} min read`;
};
