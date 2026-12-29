import { useEffect, useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, EyeOff, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEMO_DONORBOX_URL, DONORBOX_CONFIG } from '../config/donorbox';
import { DonorboxEmbed } from '../components/DonorboxEmbed';

/**
 * Ruta oculta (/preview-donorbox) no enlazada en menús públicos y marcada como noindex.
 * Muestra el iframe real de Donorbox usando VITE_DONORBOX_CAMPAIGN_URL o, si aún no está
 * configurada, la campaña oficial de demostración de Donorbox.
 */
export function PreviewDonorboxPage() {
  const { t } = useLanguage();
  const initialUrl = DONORBOX_CONFIG.campaignUrl || DEMO_DONORBOX_URL;
  const [inputUrl, setInputUrl] = useState<string>(DONORBOX_CONFIG.campaignUrl);
  const [activeUrl, setActiveUrl] = useState<string>(initialUrl);

  const isUsingDemo = activeUrl === DEMO_DONORBOX_URL && !DONORBOX_CONFIG.isConfigured;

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
    const cleaned = inputUrl.trim();
    if (cleaned) {
      setActiveUrl(cleaned);
    }
  };

  const handleReset = () => {
    setInputUrl(DONORBOX_CONFIG.campaignUrl);
    setActiveUrl(DONORBOX_CONFIG.campaignUrl || DEMO_DONORBOX_URL);
  };

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-sand py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
            <EyeOff className="h-3.5 w-3.5" />
            {t.previewDonorbox.badge}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.previewDonorbox.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.previewDonorbox.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Estado de configuración de entorno */}
        {isUsingDemo ? (
          <div className="flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold">{t.previewDonorbox.demoWarningTitle}</p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                {t.previewDonorbox.demoWarningDesc}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-md border border-forest/30 bg-forest/5 p-4 text-sm text-forest-dark">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
            <div>
              <p className="font-bold">{t.previewDonorbox.liveStatusTitle}</p>
              <p className="mt-1 font-mono text-xs break-all">{activeUrl}</p>
            </div>
          </div>
        )}

        {/* Probador rápido de URL */}
        <form
          onSubmit={handleApply}
          className="rounded-lg border border-sand-deep bg-white p-6"
        >
          <h2 className="text-base font-bold text-ink">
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
              className="flex-1 rounded-md border border-sand-deep bg-sand/60 px-4 py-2.5 text-sm text-ink outline-none focus:border-forest focus:bg-white"
            />
            <button
              type="submit"
              className="rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark cursor-pointer"
            >
              {t.previewDonorbox.applyUrl}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-sand-deep bg-white px-4 py-2.5 text-sm font-semibold text-ink-muted hover:text-ink cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {t.previewDonorbox.resetDemo}
            </button>
          </div>
        </form>

        {/* Iframe real de Donorbox */}
        <div className="space-y-3">
          <h2 className="text-center text-xl font-bold text-ink">
            {t.previewDonorbox.iframeHeading}
          </h2>
          <DonorboxEmbed campaignUrl={activeUrl} />
        </div>

        {/* Guía rápida de variables de entorno para Vercel */}
        <div className="rounded-lg border border-sand-deep bg-sand p-6">
          <h2 className="text-base font-bold text-ink">
            {t.previewDonorbox.envGuideTitle}
          </h2>
          <p className="mt-1 text-xs text-ink-muted sm:text-sm">
            {t.previewDonorbox.envGuideDesc}
          </p>
          <pre className="mt-4 overflow-x-auto rounded-md bg-ink p-4 text-xs leading-relaxed text-slate-100">
{`VITE_DONORBOX_CAMPAIGN_URL=https://donorbox.org/tu-campana
VITE_DONORBOX_SHOW_IN_DONATE_PAGE=true
VITE_DONORBOX_DEFAULT_INTERVAL=m
VITE_DONORBOX_PAYPAL_EXPRESS=false`}
          </pre>
        </div>
      </section>
    </div>
  );
}
