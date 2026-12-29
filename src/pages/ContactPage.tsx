import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Send,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [chooserOpen, setChooserOpen] = useState(false);

  usePageMeta({
    title: `${t.nav.contact} — ${ORGANIZATION.name}`,
    description: t.contact.subtitle,
  });

  useEffect(() => {
    if (!chooserOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChooserOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chooserOpen]);

  const rawSubject =
    lang === 'fr'
      ? `[Site Keur Talibé Ndar] Message de ${name || 'Visiteur'}`
      : `[Web Keur Talibé Ndar] Mensaje de ${name || 'Visitante'}`;

  const rawBody =
    lang === 'fr'
      ? `Nom : ${name}\nE-mail : ${email}\n\nMessage :\n${message}`
      : `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    ORGANIZATION.email
  )}&su=${encodeURIComponent(rawSubject)}&body=${encodeURIComponent(rawBody)}`;

  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    ORGANIZATION.email
  )}&subject=${encodeURIComponent(rawSubject)}&body=${encodeURIComponent(rawBody)}`;

  const mailtoUrl = `mailto:${ORGANIZATION.email}?subject=${encodeURIComponent(
    rawSubject
  )}&body=${encodeURIComponent(rawBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ORGANIZATION.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  const handleCopyFullMessage = async () => {
    try {
      const fullText = `${ORGANIZATION.email}\n${rawSubject}\n\n${rawBody}`;
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Fallback silencioso
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopiedMessage(false);
    setChooserOpen(true);
  };

  return (
    <div className="pb-20">
      <section className="border-b border-sand-deep bg-sand py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-forest">
            {t.contact.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-6 rounded-lg border border-sand-deep bg-white p-7">
              <h2 className="text-2xl font-bold text-ink">
                {t.contact.infoTitle}
              </h2>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-sand-deep bg-sand p-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        {t.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${ORGANIZATION.email}`}
                        className="mt-0.5 block break-all font-semibold text-ink hover:text-forest transition-colors"
                      >
                        {ORGANIZATION.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      copiedEmail
                        ? 'bg-forest text-white'
                        : 'bg-ink text-white hover:bg-slate-700'
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        {t.contact.copiedEmail}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {t.contact.copyEmail}
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 rounded-md border border-sand-deep bg-sand p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-ink">
                      {ORGANIZATION.location.full[lang]}
                    </p>
                  </div>
                </div>

                <a
                  href={ORGANIZATION.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-md border border-sand-deep bg-sand p-4 transition-colors hover:border-slate-300"
                >
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {t.contact.socialLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-ink">
                      {ORGANIZATION.instagramHandle}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-lg border border-sand-deep bg-white p-7 sm:p-9"
            >
              <h2 className="text-2xl font-bold text-ink">
                {t.contact.formTitle}
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="mt-1.5 w-full rounded-md border border-sand-deep bg-sand/50 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-forest focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink"
                  >
                    {t.contact.emailInputLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    className="mt-1.5 w-full rounded-md border border-sand-deep bg-sand/50 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-forest focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-1.5 w-full rounded-md border border-sand-deep bg-sand/50 px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-forest focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {t.contact.submitButton}
              </button>

              <p className="text-xs text-ink-muted">{t.contact.helperNote}</p>
            </form>
          </div>
        </div>
      </section>

      {/* Selector de app de correo */}
      {chooserOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-chooser-title"
          onClick={() => setChooserOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-lg border border-sand-deep bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="email-chooser-title"
                  className="text-lg font-bold text-ink"
                >
                  {t.contact.modalTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {t.contact.modalSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChooserOpen(false)}
                aria-label={t.contact.closeModal}
                className="rounded-md p-1.5 text-ink-muted hover:bg-sand hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setChooserOpen(false)}
                className="flex w-full items-center justify-between rounded-md border border-sand-deep bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-forest hover:bg-forest/5"
              >
                <span>{t.contact.openGmail}</span>
                <ExternalLink className="h-4 w-4 text-forest" />
              </a>

              <a
                href={outlookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setChooserOpen(false)}
                className="flex w-full items-center justify-between rounded-md border border-sand-deep bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-forest hover:bg-forest/5"
              >
                <span>{t.contact.openOutlook}</span>
                <ExternalLink className="h-4 w-4 text-forest" />
              </a>

              <a
                href={mailtoUrl}
                onClick={() => setChooserOpen(false)}
                className="flex w-full items-center justify-between rounded-md border border-sand-deep bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-forest hover:bg-forest/5"
              >
                <span>{t.contact.openDefaultApp}</span>
                <Mail className="h-4 w-4 text-forest" />
              </a>

              <button
                type="button"
                onClick={handleCopyFullMessage}
                className={`flex w-full items-center justify-between rounded-md border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                  copiedMessage
                    ? 'border-forest bg-forest text-white'
                    : 'border-sand-deep bg-sand text-ink hover:border-slate-400'
                }`}
              >
                <span>
                  {copiedMessage
                    ? t.contact.copiedFullMessage
                    : t.contact.copyFullMessage}
                </span>
                {copiedMessage ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4 text-ink-muted" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
