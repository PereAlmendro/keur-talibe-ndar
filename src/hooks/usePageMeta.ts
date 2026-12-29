import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PageMetaOptions {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Actualiza dinámicamente título, descripción, Open Graph, Twitter Card,
 * canonical y JSON-LD opcional en cada página y cambio de idioma (ES / FR).
 */
export function usePageMeta({
  title,
  description,
  image = '/images/hero-home.jpg',
  type = 'website',
  jsonLd,
}: PageMetaOptions) {
  const { lang } = useLanguage();

  useEffect(() => {
    const origin =
      (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '') ||
      window.location.origin;
    const currentUrl = `${origin}${window.location.pathname}`;
    const absoluteImage = image.startsWith('http')
      ? image
      : `${origin}${image.startsWith('/') ? image : `/${image}`}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', currentUrl);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'es_ES');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);
    upsertCanonical(currentUrl);
  }, [title, description, image, type, lang]);

  useEffect(() => {
    if (!jsonLd) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.dynamicSeo = 'true';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [jsonLd]);
}
