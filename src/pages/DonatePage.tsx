import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Landmark,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { DONORBOX_CONFIG } from '../config/donorbox';
import { DonorboxEmbed } from '../components/DonorboxEmbed';

export function DonatePage() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyIban = async () => {
    try {
      await navigator.clipboard.writeText(ORGANIZATION.bankTransfer.iban);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="border-b border-sand-deep bg-sand py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-terracotta">
            {t.donate.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.donate.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.donate.subtitle}
          </p>
        </div>
      </section>

      {/* Donorbox en producción (se activa solo al configurar VITE_DONORBOX_* en Vercel) */}
      {DONORBOX_CONFIG.showInDonatePage && (
        <section className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
          <DonorboxEmbed campaignUrl={DONORBOX_CONFIG.campaignUrl} />
        </section>
      )}

      {/* Bank Transfer Card */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-sand-deep bg-white shadow-xs">
          <div className="border-b border-forest-dark bg-forest px-6 py-6 text-white sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/15">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  {t.donate.bankTitle}
                </h2>
                <p className="text-sm text-white/85">{t.donate.bankSubtitle}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            {ORGANIZATION.bankTransfer.isPlaceholder && (
              <div className="rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
                {t.donate.placeholderNotice}
              </div>
            )}

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-sand-deep bg-sand p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t.donate.holderLabel}
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  {ORGANIZATION.bankTransfer.accountHolder}
                </dd>
              </div>

              <div className="rounded-md border border-sand-deep bg-sand p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t.donate.bankLabel}
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  {ORGANIZATION.bankTransfer.bankName}
                </dd>
              </div>

              <div className="rounded-md border border-sand-deep bg-sand p-4 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {t.donate.ibanLabel}
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-bold tracking-wider text-ink sm:text-xl">
                      {ORGANIZATION.bankTransfer.iban}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyIban}
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      copied
                        ? 'bg-forest text-white'
                        : 'bg-ink text-white hover:bg-slate-700'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        {t.donate.copiedButton}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        {t.donate.copyButton}
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-md border border-sand-deep bg-sand p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t.donate.bicLabel}
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  {ORGANIZATION.bankTransfer.bic}
                </dd>
              </div>

              <div className="rounded-md border border-sand-deep bg-sand p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t.donate.conceptLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {ORGANIZATION.bankTransfer.conceptExample[lang]}
                </dd>
              </div>
            </dl>

            <p className="text-sm text-ink-muted">
              {t.donate.receiptNote}{' '}
              <a
                href={`mailto:${ORGANIZATION.email}`}
                className="font-semibold text-forest underline decoration-forest/40 underline-offset-4 hover:text-forest-dark"
              >
                {ORGANIZATION.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Other ways to help */}
      <section className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-ink sm:text-3xl">
          {t.donate.otherWaysTitle}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Calendar 2027 */}
          <div className="flex flex-col justify-between rounded-lg border border-sand-deep bg-white p-6">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">
                {t.donate.calendarCardTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {t.donate.calendarCardDesc}
              </p>
            </div>
            <a
              href={ORGANIZATION.calendarFormUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              {t.donate.calendarCardCta}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Social sharing */}
          <div className="flex flex-col justify-between rounded-lg border border-sand-deep bg-white p-6">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
                <Instagram className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">
                {t.donate.shareCardTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {t.donate.shareCardDesc}
              </p>
            </div>
            <a
              href={ORGANIZATION.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              {t.donate.shareCardCta}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Allies / Schools */}
          <div className="flex flex-col justify-between rounded-lg border border-sand-deep bg-white p-6">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">
                {t.donate.allyCardTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {t.donate.allyCardDesc}
              </p>
            </div>
            <Link
              to="/contacto"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              <Users className="h-4 w-4" />
              {t.donate.allyCardCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
