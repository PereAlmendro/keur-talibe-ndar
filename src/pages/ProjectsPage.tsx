import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { DONATE_CTA_PATH } from '../config/donorbox';
import { usePageMeta } from '../hooks/usePageMeta';
import projectsDataRaw from '../content/page-projects.json';

interface ProjectCmsItem {
  image?: string;
  tag_es?: string;
  tag_fr?: string;
  title_es?: string;
  title_fr?: string;
  description_es?: string;
  description_fr?: string;
}

const projectItems: ProjectCmsItem[] =
  (projectsDataRaw as { items?: ProjectCmsItem[] }).items ?? [];

export function ProjectsPage() {
  const { lang, t } = useLanguage();

  usePageMeta({
    title: `${t.nav.projects} — ${ORGANIZATION.name}`,
    description: t.projects.subtitle,
    image: projectItems[0]?.image || '/images/project-education.jpg',
  });

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-sand py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.projects.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.projects.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.projects.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {projectItems.map((item, idx) => {
          const tag = (lang === 'fr' && item.tag_fr) || item.tag_es || '';
          const title = (lang === 'fr' && item.title_fr) || item.title_es || '';
          const description =
            (lang === 'fr' && item.description_fr) || item.description_es || '';

          return (
            <article
              key={`${title}-${idx}`}
              className="grid items-center gap-8 overflow-hidden rounded-lg border border-sand-deep bg-white p-6 sm:p-8 lg:grid-cols-12"
            >
              {item.image && (
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <img
                    src={item.image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-md border border-sand-deep object-cover"
                  />
                </div>
              )}
              <div
                className={`space-y-3 ${item.image ? 'lg:col-span-7' : 'lg:col-span-12'} ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                {tag && (
                  <span className="inline-block rounded bg-forest/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                    {tag}
                  </span>
                )}
                <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                  {title}
                </h2>
                <p className="whitespace-pre-line text-base leading-relaxed text-ink-muted">
                  {description}
                </p>
              </div>
            </article>
          );
        })}

        {/* CTA Banner */}
        <div className="rounded-lg border border-sand-deep bg-sand p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            {t.projects.ctaTitle}
          </h2>
          <div className="mt-6">
            <Link
              to={DONATE_CTA_PATH}
              className="inline-flex items-center gap-2 rounded-md bg-terracotta px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t.projects.ctaButton}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
