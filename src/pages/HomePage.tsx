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
const PILLAR_ACCENTS = [
  'bg-forest/10 text-forest',
  'bg-terracotta/10 text-terracotta',
  'bg-ochre/15 text-amber-800',
  'bg-sky-ndar/12 text-sky-ndar',
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const latestNews = getLatestNews(2);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-6 pb-14 sm:px-6 md:pt-8 md:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-forest/5 px-3.5 py-1.5 text-xs font-semibold text-forest">
              <span className="h-2 w-2 rounded-full bg-forest" />
              {t.home.badge}
            </span>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {t.home.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/asociate"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-dark hover:shadow"
              >
                <Heart className="h-4 w-4 fill-current" />
                {t.home.heroPrimaryCta}
              </Link>
              <Link
                to="/quienes-somos"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-sand-deep/40"
              >
                {t.home.heroSecondaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-sand-deep bg-white p-2 shadow-xl shadow-ink/5">
              <img
                src={SITE_IMAGES.homeHero}
                alt="Saint-Louis, Senegal"
                className="aspect-[16/11] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-sand-deep bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.home.stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-display text-2xl font-bold text-forest sm:text-3xl">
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
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sand-deep bg-white p-2 shadow-md shadow-ink/5">
              <img
                src={SITE_IMAGES.homeContext}
                alt="Educación y comunidad en Saint-Louis"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-forest">
              {t.home.contextEyebrow}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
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
      <section className="bg-white py-16 sm:py-24 border-y border-sand-deep">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-forest">
              {t.home.pillarsEyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.home.pillarsTitle}
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              {t.home.pillarsSubtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const accent = PILLAR_ACCENTS[idx % PILLAR_ACCENTS.length];
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-sand-deep bg-sand/60 p-6 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-ink">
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
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-forest text-white shadow-lg">
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-amber-200">
                  <Calendar className="h-3.5 w-3.5" />
                  {t.home.calendarBadge}
                </span>
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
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
                  className="inline-flex items-center gap-2 rounded-full bg-ochre px-6 py-3.5 text-sm font-bold text-ink shadow-sm transition-transform hover:scale-[1.02] hover:bg-amber-400"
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
        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-forest">
                  {t.home.latestNewsEyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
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
                    className="group flex flex-col overflow-hidden rounded-3xl border border-sand-deep bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {post.image && (
                      <Link
                        to={`/noticias/${post.slug}`}
                        className="block overflow-hidden"
                      >
                        <img
                          src={post.image}
                          alt={title}
                          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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
                        <span>{formatNewsDate(post.date, lang)}</span>
                      </div>
                      <h3 className="font-display mt-3 text-xl font-bold text-ink group-hover:text-forest transition-colors">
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
      <section className="bg-sand-deep/60 py-16 sm:py-20 border-t border-sand-deep">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            {t.home.finalCtaTitle}
          </h2>
          <p className="mt-4 text-base text-ink-muted sm:text-lg">
            {t.home.finalCtaSubtitle}
          </p>
          <div className="mt-8">
            <Link
              to="/asociate"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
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
