import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ORGANIZATION } from '../config/organization';
import { DONATE_CTA_PATH } from '../config/donorbox';
import { SITE_IMAGES } from '../config/siteImages';

export function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-ink text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SITE_IMAGES.logo}
                alt={ORGANIZATION.name}
                className="h-12 w-12 rounded-full bg-white p-0.5 object-cover"
              />
              <div>
                <p className="text-lg font-bold text-white">
                  {ORGANIZATION.name}
                </p>
                <p className="text-xs text-slate-400">
                  {ORGANIZATION.tagline[lang]}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/quienes-somos" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/que-hacemos" className="hover:text-white transition-colors">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link to="/estancias" className="hover:text-white transition-colors">
                  {t.nav.stays}
                </Link>
              </li>
              <li>
                <Link to="/noticias" className="hover:text-white transition-colors">
                  {t.nav.news}
                </Link>
              </li>
              <li>
                <Link to={DONATE_CTA_PATH} className="hover:text-white transition-colors">
                  {t.nav.donate}
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{ORGANIZATION.location.full[lang]}</span>
              </li>
              <li>
                <a
                  href={`mailto:${ORGANIZATION.email}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{ORGANIZATION.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={ORGANIZATION.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{ORGANIZATION.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {ORGANIZATION.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/aviso-legal" className="hover:text-white transition-colors">
              {t.footer.legalNotice}
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/privacidad" className="hover:text-white transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <div className="flex items-center gap-1.5 pl-2" aria-hidden="true">
              <span className="h-1.5 w-5 rounded-xs bg-forest" />
              <span className="h-1.5 w-5 rounded-xs bg-ochre" />
              <span className="h-1.5 w-5 rounded-xs bg-terracotta" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
