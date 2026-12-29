import { useState, type FormEvent } from 'react';
import { Instagram, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      lang === 'fr'
        ? `[Site Keur Talibé Ndar] Message de ${name || 'Visiteur'}`
        : `[Web Keur Talibé Ndar] Mensaje de ${name || 'Visitante'}`
    );
    const body = encodeURIComponent(
      lang === 'fr'
        ? `Nom : ${name}\nE-mail : ${email}\n\nMessage :\n${message}`
        : `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:${ORGANIZATION.email}?subject=${subject}&body=${body}`;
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
                <a
                  href={`mailto:${ORGANIZATION.email}`}
                  className="flex items-start gap-3.5 rounded-md border border-sand-deep bg-sand p-4 transition-colors hover:border-slate-300"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {t.contact.emailLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-ink break-all">
                      {ORGANIZATION.email}
                    </p>
                  </div>
                </a>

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
                  rel="noreferrer"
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
    </div>
  );
}
