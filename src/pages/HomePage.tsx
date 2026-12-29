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
import { DONATE_CTA_PATH } from '../config/donorbox';
import { SITE_IMAGES } from '../config/siteImages';
import { formatNewsDate, getLatestNews, getLocalizedPost } from '../lib/news';
import { usePageMeta } from '../hooks/usePageMeta';

const PILLAR_ICONS = [BookOpen, HeartPulse, Utensils, ShieldCheck];

export function HomePage() {
  const { lang, t } = useLanguage();
  const latestNews = getLatestNews(2);

  usePageMeta({
    title: `${ORGANIZATION.name} — ${ORGANIZATION.tagline[lang]}`,
    description: t.home.heroSubtitle,
    image: SITE_IMAGES.homeHero,
  });

  return (
    <div>
      {/* Hero — Foto de portada grande con panel semitransparente de alto contraste (WCAG AAA) */}
      <section className="relative flex min-h-[500px] items-end overflow-hidden bg-slate-950 sm:min-h-[560px] lg:min-h-[620px]">
        <img
          src={SITE_IMAGES.homeHero}
          alt="Keur Talibé Ndar en Saint-Louis, Senegal"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Degradado general suave para equilibrar luz y garantizar lectura */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-slate-950/10"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 pt-20 sm:px-6 sm:pb-14 lg:px-8">
          <div className="max-w-2xl rounded-md border-l-4 border-terracotta bg-slate-950/60 p-6 shadow-xl backdrop-blur-xs sm:p-8 lg:p-10">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.home.heroTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-100 sm:text-lg">
              {t.home.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={DONATE_CTA_PATH}
                className="inline-flex items-center gap-2 rounded-md bg-terracotta px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-terracotta-dark"
              >
                <Heart className="h-4 w-4 fill-current" />
                {t.home.heroPrimaryCta}
              </Link>
              <Link
                to="/quienes-somos"
                className="inline-flex items-center gap-2 rounded-md border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                {t.home.heroSecondaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Context Section: Who are the talibé children */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-t-2 border-ink pt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-forest">
              {t.home.contextEyebrow}
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-sand-deep bg-sand">
                <img
                  src={SITE_IMAGES.homeContext}
                  alt="Keur Talibé Ndar en Saint-Louis"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-7">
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
                  className="inline-flex items-center gap-2 border-b-2 border-forest pb-0.5 text-sm font-bold text-forest transition-colors hover:border-forest-dark hover:text-forest-dark"
                >
                  {t.home.contextCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Pillars */}
      <section className="border-y border-sand-deep bg-sand py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-t-2 border-ink pt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-forest">
              {t.home.pillarsEyebrow}
            </p>
            <div className="mt-2 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t.home.pillarsTitle}
              </h2>
              <p className="max-w-md text-sm text-ink-muted sm:text-base">
                {t.home.pillarsSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-md border border-sand-deep border-t-4 border-t-forest bg-white p-6"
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
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-md border-l-4 border-ochre bg-forest text-white">
            <div className="grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded bg-white/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  <Calendar className="h-3.5 w-3.5" />
                  {t.home.calendarBadge}
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">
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
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-bold text-forest-dark transition-colors hover:bg-slate-100"
                >
                  {t.home.calendarCta}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News — estilo editorial */}
      {latestNews.length > 0 && (
        <section className="border-t border-sand-deep bg-sand py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-terracotta">
                  {t.home.latestNewsEyebrow}
                </p>
                <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {t.home.latestNewsTitle}
                </h2>
              </div>
              <Link
                to="/noticias"
                className="inline-flex items-center gap-1.5 border-b-2 border-ink pb-0.5 text-sm font-bold text-ink transition-colors hover:border-forest hover:text-forest"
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
                    className="group flex flex-col overflow-hidden rounded-md border border-sand-deep bg-white transition-colors hover:border-slate-400"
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
                          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </Link>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                        {category && (
                          <span className="rounded-xs bg-forest px-2 py-0.5 font-bold uppercase tracking-wider text-white">
                            {category}
                          </span>
                        )}
                        <span className="font-medium">
                          {formatNewsDate(post.date, lang)}
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl font-bold leading-snug text-ink group-hover:text-forest transition-colors">
                        <Link to={`/noticias/${post.slug}`}>{title}</Link>
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                        {summary}
                      </p>
                      <Link
                        to={`/noticias/${post.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-forest-dark"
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
              to={DONATE_CTA_PATH}
              className="inline-flex items-center gap-2 rounded-md bg-terracotta px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-terracotta-dark"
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
