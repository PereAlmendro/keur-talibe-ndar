import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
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
    `text-sm font-medium transition-colors ${
      isActive ? 'text-forest font-semibold' : 'text-ink-muted hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-sand-deep/80 bg-sand/90 backdrop-blur-md">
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
            className="h-11 w-11 rounded-full shadow-sm transition-transform group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="font-display block text-lg font-bold tracking-tight text-ink">
              {ORGANIZATION.name}
            </span>
            <span className="block text-xs text-ink-muted">
              {ORGANIZATION.location.city}, {ORGANIZATION.location.country[lang]}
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

          {/* Language switcher */}
          <div
            className="flex items-center rounded-full border border-sand-deep bg-white p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Selector de idioma"
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'es'
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'fr'
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              FR
            </button>
          </div>

          <Link
            to="/asociate"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-dark hover:shadow"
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
            className="rounded-full border border-sand-deep bg-white px-3 py-1.5 text-xs font-semibold text-ink"
          >
            {lang === 'es' ? 'FR' : 'ES'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="rounded-lg p-2 text-ink hover:bg-sand-deep/60"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-sand-deep bg-white px-4 pb-5 pt-3 md:hidden">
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
              to="/asociate"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white"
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
