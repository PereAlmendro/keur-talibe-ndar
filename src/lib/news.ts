import type { Language } from '../i18n/translations';

export interface NewsPostRaw {
  title: string;
  title_fr?: string;
  date: string;
  published?: boolean;
  image?: string;
  category_es?: string;
  category_fr?: string;
  summary_es: string;
  summary_fr?: string;
  body_es: string;
  body_fr?: string;
}

export interface NewsPost extends NewsPostRaw {
  slug: string;
}

const modules = import.meta.glob<{ default: NewsPostRaw }>(
  '../content/news/*.json',
  { eager: true }
);

function extractSlug(filePath: string): string {
  const filename = filePath.split('/').pop() || '';
  return filename.replace(/\.json$/, '');
}

const allPosts: NewsPost[] = Object.entries(modules)
  .map(([path, mod]) => ({
    ...mod.default,
    slug: extractSlug(path),
  }))
  .filter((post) => post.published !== false)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getAllNews(): NewsPost[] {
  return allPosts;
}

export function getLatestNews(limit = 3): NewsPost[] {
  return allPosts.slice(0, limit);
}

export function getNewsBySlug(slug: string): NewsPost | undefined {
  return allPosts.find((post) => post.slug === slug);
}

export function getLocalizedPost(post: NewsPost, lang: Language) {
  return {
    title: (lang === 'fr' && post.title_fr) || post.title,
    category: (lang === 'fr' && post.category_fr) || post.category_es || '',
    summary: (lang === 'fr' && post.summary_fr) || post.summary_es,
    body: (lang === 'fr' && post.body_fr) || post.body_es,
  };
}

export function formatNewsDate(dateStr: string, lang: Language): string {
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}
