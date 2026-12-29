import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { DONATE_CTA_PATH } from '../config/donorbox';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatNewsDate, getLocalizedPost, getNewsBySlug } from '../lib/news';

export function NewsDetailPage() {
  const { slug = '' } = useParams();
  const { lang, t } = useLanguage();
  const post = getNewsBySlug(slug);

  const localized = post ? getLocalizedPost(post, lang) : null;

  const articleJsonLd = useMemo(() => {
    if (!post || !localized) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: localized.title,
      description: localized.summary,
      datePublished: post.date,
      image: post.image ? [post.image] : undefined,
      inLanguage: lang,
      author: {
        '@type': 'Organization',
        name: ORGANIZATION.name,
      },
      publisher: {
        '@type': 'Organization',
        name: ORGANIZATION.name,
      },
    };
  }, [post, localized, lang]);

  usePageMeta({
    title: localized
      ? `${localized.title} — ${ORGANIZATION.name}`
      : `${t.news.notFoundTitle} — ${ORGANIZATION.name}`,
    description: localized ? localized.summary : t.news.notFoundDesc,
    image: post?.image || '/images/hero-home.jpg',
    type: localized ? 'article' : 'website',
    jsonLd: articleJsonLd,
  });

  if (!post || !localized) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-ink">
          {t.news.notFoundTitle}
        </h1>
        <p className="mt-3 text-base text-ink-muted">{t.news.notFoundDesc}</p>
        <div className="mt-8">
          <Link
            to="/noticias"
            className="inline-flex items-center gap-2 rounded-md bg-forest px-6 py-3 text-sm font-semibold text-white hover:bg-forest-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.news.backToList}
          </Link>
        </div>
      </div>
    );
  }

  const { title, summary, body, category } = localized;
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="pb-20">
      <div className="border-b border-sand-deep bg-sand py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/noticias"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.news.backToList}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            {category && (
              <span className="rounded bg-forest/10 px-2.5 py-1 font-semibold text-forest">
                {category}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatNewsDate(post.date, lang)}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {summary}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {post.image && (
          <div className="mb-10 overflow-hidden rounded-lg border border-sand-deep bg-sand">
            <img
              src={post.image}
              alt={title}
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <div className="space-y-5 text-base leading-relaxed text-ink/90 sm:text-lg">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-sand-deep bg-sand p-6 sm:p-8">
          <div>
            <p className="text-lg font-bold text-ink">
              {t.home.finalCtaTitle}
            </p>
          </div>
          <Link
            to={DONATE_CTA_PATH}
            className="inline-flex items-center gap-2 rounded-md bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
          >
            <Heart className="h-4 w-4 fill-current" />
            {t.nav.donate}
          </Link>
        </div>
      </div>
    </article>
  );
}
