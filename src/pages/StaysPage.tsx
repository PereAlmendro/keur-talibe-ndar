import { Link } from 'react-router-dom';
import { Compass, ExternalLink, FileText, Handshake, Mail, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { SITE_IMAGES } from '../config/siteImages';
import { usePageMeta } from '../hooks/usePageMeta';

const ICONS = [Compass, Handshake, Sun];

export function StaysPage() {
  const { t } = useLanguage();

  usePageMeta({
    title: `${t.nav.stays} — ${ORGANIZATION.name}`,
    description: t.stays.subtitle,
    image: SITE_IMAGES.staysBanner,
  });

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-sand py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.stays.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.stays.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.stays.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ORGANIZATION.staysPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <FileText className="h-4 w-4" />
              {t.stays.pdfButton}
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-md border border-sand-deep bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-50"
            >
              <Mail className="h-4 w-4" />
              {t.stays.ctaButton}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-sand-deep bg-sand">
          <img
            src={SITE_IMAGES.staysBanner}
            alt="Atardecer en Saint-Louis, Senegal"
            loading="lazy"
            decoding="async"
            className="aspect-[16/8] w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.stays.points.map((point, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={point.title}
                className="rounded-lg border border-sand-deep bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-ink">
                  {point.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-lg border border-forest-dark bg-forest p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {t.stays.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {t.stays.ctaDesc}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ORGANIZATION.staysPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-forest-dark transition-colors hover:bg-slate-100"
            >
              <FileText className="h-4 w-4" />
              {t.stays.pdfButton}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Mail className="h-4 w-4" />
              {t.stays.ctaButton}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
