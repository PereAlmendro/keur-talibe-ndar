import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  mode: 'legal' | 'privacy';
}

export function LegalPage({ mode }: LegalPageProps) {
  const { t } = useLanguage();
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? t.legal.privacyTitle : t.legal.legalTitle;
  const body = isPrivacy ? t.legal.privacyBody : t.legal.legalBody;

  usePageMeta({
    title: `${title} — ${ORGANIZATION.name}`,
    description: `${title} · ${ORGANIZATION.name}`,
  });

  const blocks = body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-sand py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.nav.home}
          </Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-6 rounded-lg border border-sand-deep bg-white p-6 sm:p-10">
          {blocks.map((block, idx) => {
            const lines = block.split('\n');
            const hasHeading = lines.length > 1 && lines[0].length < 70;
            if (hasHeading) {
              const [heading, ...rest] = lines;
              return (
                <div key={idx} className="space-y-2">
                  <h2 className="text-lg font-bold text-ink">{heading}</h2>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-ink-muted sm:text-base">
                    {rest.join('\n')}
                  </p>
                </div>
              );
            }
            return (
              <p
                key={idx}
                className="whitespace-pre-line text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                {block}
              </p>
            );
          })}
        </div>
      </section>
    </div>
  );
}
