import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_IMAGES } from '../config/siteImages';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="border-b border-sand-deep bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.about.eyebrow}
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.about.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-3xl font-bold text-ink">
              {t.about.storyTitle}
            </h2>
            {t.about.story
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
                to="/que-hacemos"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
              >
                {t.nav.projects}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-sand-deep bg-white p-2 shadow-md">
              <img
                src={SITE_IMAGES.aboutStory}
                alt="Comunidad en Pikine, Saint-Louis"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-sand-deep bg-white p-8 sm:p-12">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {t.about.valuesTitle}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.about.values.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl bg-sand/70 p-6 border border-sand-deep/70"
              >
                <CheckCircle2 className="h-6 w-6 text-forest" />
                <h3 className="font-display mt-4 text-lg font-bold text-ink">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
