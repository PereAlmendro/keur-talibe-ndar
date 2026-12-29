import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Calendar,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Instagram,
  Landmark,
  Mail,
  Users,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { ORGANIZATION } from "../config/organization";
import { DONORBOX_CONFIG } from "../config/donorbox";
import { DonorboxWidget } from "../components/DonorboxWidget";
import { usePageMeta } from "../hooks/usePageMeta";

export function DonatePage() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: `${t.nav.donate} — ${ORGANIZATION.name}`,
    description: t.donate.subtitle,
  });

  const showDonorbox = DONORBOX_CONFIG.isActive;
  const showBankTransfer = ORGANIZATION.bankTransfer.enableBankTransfer;
  const showBoth = showDonorbox && showBankTransfer;
  const activeDonorboxUrl = showDonorbox ? DONORBOX_CONFIG.campaignUrl : "";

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
      <section className="border-b border-sand-deep bg-sand py-12 sm:py-16">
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

      {/* Main Donation Area */}
      <section
        className={`mx-auto px-4 py-10 sm:px-6 sm:py-14 lg:px-8 ${
          showBoth ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        {!showDonorbox && !showBankTransfer ? (
          <div className="overflow-hidden rounded-lg border border-sand-deep border-t-4 border-t-forest bg-white p-8 text-center shadow-xs sm:p-12">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md bg-forest/10 text-forest">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
              {t.donate.contactFallbackTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink-muted">
              {t.donate.contactFallbackDesc}
            </p>
            <div className="mt-7">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-md bg-terracotta px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-terracotta-dark"
              >
                <Mail className="h-4 w-4" />
                {t.donate.contactFallbackCta}
              </Link>
            </div>
          </div>
        ) : (
        <div
          className={
            showBoth
              ? "grid items-start gap-6 sm:gap-8 lg:grid-cols-12"
              : "block"
          }
        >
          {/* Online Donation (Donorbox) */}
          {showDonorbox && (
            <div
              className={`overflow-hidden rounded-lg border border-sand-deep border-t-4 border-t-forest bg-white shadow-xs ${
                showBoth ? "lg:col-span-6" : ""
              }`}
            >
              <div className="border-b border-sand-deep bg-white px-5 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-forest/10 text-forest">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-ink sm:text-xl">
                      {t.donate.onlineTitle}
                    </h2>
                    <p className="text-xs text-ink-muted sm:text-sm">
                      {t.donate.onlineSubtitle}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-8">
                <DonorboxWidget campaignUrl={activeDonorboxUrl} />
              </div>
            </div>
          )}

          {/* Bank Transfer Card */}
          {showBankTransfer && (
          <div
            className={`overflow-hidden rounded-lg border border-sand-deep border-t-4 border-t-ink bg-white shadow-xs ${
              showBoth ? "lg:col-span-6" : ""
            }`}
          >
            <div className="border-b border-sand-deep bg-white px-5 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-sand text-ink">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink sm:text-xl">
                    {t.donate.bankTitle}
                  </h2>
                  <p className="text-xs text-ink-muted sm:text-sm">
                    {t.donate.bankSubtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-8">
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
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        {t.donate.ibanLabel}
                      </dt>
                      <dd className="mt-1 break-words font-mono text-base font-bold tracking-wide text-ink sm:text-xl sm:tracking-wider">
                        {ORGANIZATION.bankTransfer.iban}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyIban}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        copied
                          ? "bg-forest text-white"
                          : "bg-ink text-white hover:bg-slate-700"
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
                  <dd className="mt-1 break-all font-mono text-sm font-semibold text-ink">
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
                {t.donate.receiptNote}{" "}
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
          )}
        </div>
        )}
      </section>

      {/* Other ways to help */}
      <section className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="border-t-2 border-ink pt-4">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            {t.donate.otherWaysTitle}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {/* Calendar 2027 */}
          <div className="flex flex-col justify-between rounded-md border border-sand-deep border-t-4 border-t-forest bg-white p-6">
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
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              {t.donate.calendarCardCta}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Social sharing */}
          <div className="flex flex-col justify-between rounded-md border border-sand-deep border-t-4 border-t-forest bg-white p-6">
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
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              {t.donate.shareCardCta}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Allies / Schools */}
          <div className="flex flex-col justify-between rounded-md border border-sand-deep border-t-4 border-t-forest bg-white p-6">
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
