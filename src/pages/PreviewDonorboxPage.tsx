import { useEffect, useState, type FormEvent } from 'react';
import { EyeOff, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { DonorboxEmbed } from '../components/DonorboxEmbed';
import { DonorboxButton } from '../components/DonorboxButton';

/**
 * Ruta oculta (/preview-donorbox) no enlazada desde la navegación pública.
 * Permite previsualizar y probar la integración de Donorbox (inline + popup).
 */
export function PreviewDonorboxPage() {
  const { t } = useLanguage();
  const [inputUrl, setInputUrl] = useState<string>(ORGANIZATION.donorboxCampaignUrl);
  const [activeUrl, setActiveUrl] = useState<string>(ORGANIZATION.donorboxCampaignUrl);

  // Marca la página como noindex, nofollow mientras esté montada
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    setActiveUrl(inputUrl.trim());
  };

  const handleReset = () => {
    setInputUrl('');
    setActiveUrl('');
  };

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-900">
            <EyeOff className="h-3.5 w-3.5" />
            {t.previewDonorbox.badge}
          </span>
          <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.previewDonorbox.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.previewDonorbox.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Probador de URL opcional */}
        <form
          onSubmit={handleApply}
          className="rounded-3xl border border-sand-deep bg-white p-6 sm:p-8"
        >
          <h2 className="font-display text-lg font-bold text-ink">
            {t.previewDonorbox.testUrlTitle}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            {t.previewDonorbox.testUrlDesc}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder={t.previewDonorbox.testUrlPlaceholder}
              className="flex-1 rounded-xl border border-sand-deep bg-sand/50 px-4 py-2.5 text-sm text-ink outline-none focus:border-forest focus:bg-white"
            />
            <button
              type="submit"
              className="rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark cursor-pointer"
            >
              {t.previewDonorbox.applyUrl}
            </button>
            {activeUrl && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sand-deep bg-white px-4 py-2.5 text-sm font-semibold text-ink-muted hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                {t.previewDonorbox.resetDemo}
              </button>
            )}
          </div>
        </form>

        {/* Grid con los dos modos */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t.previewDonorbox.inlineTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                {t.previewDonorbox.inlineDesc}
              </p>
            </div>
            <DonorboxEmbed campaignUrl={activeUrl} />
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t.previewDonorbox.popupTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                {t.previewDonorbox.popupDesc}
              </p>
            </div>
            <div className="rounded-2xl border border-sand-deep bg-white p-6 shadow-sm">
              <DonorboxButton campaignUrl={activeUrl} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
