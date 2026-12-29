import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatNewsDate, getAllNews, getLocalizedPost } from '../lib/news';

export function NewsPage() {
  const { lang, t } = useLanguage();
  const posts = getAllNews();

  usePageMeta({
    title: `${t.nav.news} — ${ORGANIZATION.name}`,
    description: t.news.subtitle,
  });

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-sand py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.news.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.news.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.news.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="rounded-lg border border-sand-deep bg-sand p-12 text-center text-ink-muted">
            {t.news.emptyState}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const { title, summary, category } = getLocalizedPost(post, lang);

              return (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-lg border border-sand-deep bg-white transition-colors hover:border-slate-300"
                >
                  {post.image && (
                    <Link
                      to={`/noticias/${post.slug}`}
                      className="block overflow-hidden border-b border-sand-deep"
                    >
                      <img
                        src={post.image}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      {category && (
                        <span className="rounded bg-forest/10 px-2 py-0.5 font-semibold text-forest">
                          {category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatNewsDate(post.date, lang)}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold leading-snug text-ink group-hover:text-forest transition-colors">
                      <Link to={`/noticias/${post.slug}`}>{title}</Link>
                    </h2>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                      {summary}
                    </p>

                    <div className="mt-5 border-t border-sand-deep pt-4">
                      <Link
                        to={`/noticias/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
                      >
                        {t.news.readMore}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
