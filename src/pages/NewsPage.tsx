import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatNewsDate, getAllNews, getLocalizedPost } from '../lib/news';

export function NewsPage() {
  const { lang, t } = useLanguage();
  const posts = getAllNews();

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.news.eyebrow}
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.news.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.news.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {posts.length === 0 ? (
          <div className="rounded-3xl border border-sand-deep bg-white p-12 text-center text-ink-muted">
            {t.news.emptyState}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const { title, summary, category } = getLocalizedPost(post, lang);

              return (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-sand-deep bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  {post.image && (
                    <Link
                      to={`/novedades/${post.slug}`}
                      className="block overflow-hidden"
                    >
                      <img
                        src={post.image}
                        alt={title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      {category && (
                        <span className="rounded-full bg-forest/10 px-2.5 py-0.5 font-semibold text-forest">
                          {category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatNewsDate(post.date, lang)}
                      </span>
                    </div>

                    <h2 className="font-display mt-3 text-xl font-bold leading-snug text-ink group-hover:text-forest transition-colors">
                      <Link to={`/novedades/${post.slug}`}>{title}</Link>
                    </h2>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                      {summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-sand-deep/70">
                      <Link
                        to={`/novedades/${post.slug}`}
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
