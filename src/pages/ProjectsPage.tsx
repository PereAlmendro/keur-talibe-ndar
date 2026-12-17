import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.projects.eyebrow}
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.projects.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.projects.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        {t.projects.items.map((item, idx) => (
          <article
            key={item.title}
            className="grid items-center gap-8 overflow-hidden rounded-3xl border border-sand-deep bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12"
          >
            <div
              className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
            <div
              className={`space-y-4 lg:col-span-7 ${
                idx % 2 === 1 ? 'lg:order-1' : ''
              }`}
            >
              <span className="inline-block rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
                {item.tag}
              </span>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {item.title}
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          </article>
        ))}

        {/* CTA Banner */}
        <div className="rounded-3xl bg-sand-deep/70 p-8 text-center sm:p-12 border border-sand-deep">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t.projects.ctaTitle}
          </h2>
          <div className="mt-6">
            <Link
              to="/colabora"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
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
