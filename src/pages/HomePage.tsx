import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
  Heart,
  HeartPulse,
  ShieldCheck,
  Utensils,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { SITE_IMAGES } from '../config/siteImages';
import { formatNewsDate, getLatestNews, getLocalizedPost } from '../lib/news';

const PILLAR_ICONS = [BookOpen, HeartPulse, Utensils, ShieldCheck];

export function HomePage() {
  const { lang, t } = useLanguage();
  const latestNews = getLatestNews(2);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-6 pb-14 sm:px-6 md:pt-8 md:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-md border border-forest/20 bg-forest/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" />
              {t.home.badge}
            </span>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {t.home.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/asociate"
                className="inline-flex items-center gap-2 rounded-md bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
              >
                <Heart className="h-4 w-4 fill-current" />
                {t.home.heroPrimaryCta}
              </Link>
              <Link
                to="/quienes-somos"
                className="inline-flex items-center gap-2 rounded-md border border-sand-deep bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand"
              >
                {t.home.heroSecondaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-sand-deep bg-sand">
              <img
                src={SITE_IMAGES.homeHero}
                alt="Saint-Louis, Senegal"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-sand-deep bg-sand">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-9 sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.home.stats.map((stat) => (
            <div
              key={stat.label}
              className="border-l-2 border-forest/30 pl-4"
            >
              <p className="text-2xl font-bold text-forest sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-ink-muted sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Context Section: Who are the talibé children */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-sand-deep bg-sand">
              <img
                src={SITE_IMAGES.homeContext}
                alt="Educación y comunidad en Saint-Louis"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-forest">
              {t.home.contextEyebrow}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.home.contextTitle}
            </h2>
            {t.home.contextBody
              .split(/\n\s*\n/)
              .map((p) => p.trim())
              .filter(Boolean)
              .map((paragraph, idx) => (
                <p
                  key={idx}
                  className="whitespace-pre-line text-base leading-relaxed text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
            <div className="pt-2">
              <Link
                to="/quienes-somos"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
              >
                {t.home.contextCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Action Pillars */}
      <section className="border-y border-sand-deep bg-sand py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-forest">
              {t.home.pillarsEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.home.pillarsTitle}
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              {t.home.pillarsSubtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-lg border border-sand-deep bg-white p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Campaign: Calendarios 2027 */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-lg border border-forest-dark bg-forest text-white">
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  <Calendar className="h-3.5 w-3.5" />
                  {t.home.calendarBadge}
                </span>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  {t.home.calendarTitle}
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-white/90">
                  {t.home.calendarDescription}
                </p>
                <p className="text-xs text-white/75">{t.home.calendarNote}</p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <a
                  href={ORGANIZATION.calendarFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-forest-dark transition-colors hover:bg-slate-100"
                >
                  {t.home.calendarCta}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      {latestNews.length > 0 && (
        <section className="border-t border-sand-deep bg-sand py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-forest">
                  {t.home.latestNewsEyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {t.home.latestNewsTitle}
                </h2>
              </div>
              <Link
                to="/noticias"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
              >
                {t.home.latestNewsCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {latestNews.map((post) => {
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
                          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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
                        <span>{formatNewsDate(post.date, lang)}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-bold text-ink group-hover:text-forest transition-colors">
                        <Link to={`/noticias/${post.slug}`}>{title}</Link>
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                        {summary}
                      </p>
                      <Link
                        to={`/noticias/${post.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
                      >
                        {t.news.readMore}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="border-t border-sand-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            {t.home.finalCtaTitle}
          </h2>
          <p className="mt-4 text-base text-ink-muted sm:text-lg">
            {t.home.finalCtaSubtitle}
          </p>
          <div className="mt-8">
            <Link
              to="/asociate"
              className="inline-flex items-center gap-2 rounded-md bg-terracotta px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t.home.finalCtaButton}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
