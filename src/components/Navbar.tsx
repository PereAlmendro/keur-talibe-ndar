import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Instagram, Mail, MapPin, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { DONATE_CTA_PATH } from '../config/donorbox';
import { SITE_IMAGES } from '../config/siteImages';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/quienes-somos', label: t.nav.about },
    { to: '/que-hacemos', label: t.nav.projects },
    { to: '/estancias', label: t.nav.stays },
    { to: '/noticias', label: t.nav.news },
    { to: '/contacto', label: t.nav.contact },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-forest' : 'text-ink-muted hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* Barra superior institucional (solo escritorio) */}
      <div className="hidden border-b border-forest-dark bg-forest-dark text-white/90 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <MapPin className="h-3.5 w-3.5 text-white/70" />
              {ORGANIZATION.location.full[lang]}
            </span>
            <a
              href={`mailto:${ORGANIZATION.email}`}
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-white/70" />
              {ORGANIZATION.email}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={ORGANIZATION.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${ORGANIZATION.instagramHandle}`}
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{ORGANIZATION.instagramHandle}</span>
            </a>

            <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />

            <div
              className="flex items-center gap-1 font-semibold"
              role="group"
              aria-label="Selector de idioma"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`rounded px-1.5 py-0.5 transition-colors cursor-pointer ${
                  lang === 'es'
                    ? 'bg-white text-forest-dark'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={`rounded px-1.5 py-0.5 transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-white text-forest-dark'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de navegación principal */}
      <div className="border-b border-sand-deep bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 group"
          >
            <img
              src={SITE_IMAGES.logo}
              alt={ORGANIZATION.name}
              className="h-11 w-11 rounded-full border border-sand-deep object-cover"
            />
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-ink">
                {ORGANIZATION.name}
              </span>
              <span className="block text-xs text-ink-muted">
                {ORGANIZATION.tagline[lang]}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}

            <Link
              to={DONATE_CTA_PATH}
              className="inline-flex items-center gap-2 rounded-md bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t.nav.donate}
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'fr' : 'es')}
              className="rounded-md border border-sand-deep bg-sand px-2.5 py-1.5 text-xs font-semibold text-ink"
            >
              {lang === 'es' ? 'FR' : 'ES'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="rounded-md p-2 text-ink hover:bg-sand"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-b border-sand-deep bg-white px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-3">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={linkClass}
            >
              {t.nav.home}
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={DONATE_CTA_PATH}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-terracotta px-5 py-3 text-sm font-semibold text-white"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t.nav.donate}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
