import esBase from '../content/translations/es.json';
import frBase from '../content/translations/fr.json';
import pageHome from '../content/page-home.json';
import pageAbout from '../content/page-about.json';
import pageProjects from '../content/page-projects.json';
import pageStays from '../content/page-stays.json';
import pageDonate from '../content/page-donate.json';
import pageContact from '../content/page-contact.json';

export type Language = 'es' | 'fr';

function pick(
  lang: Language,
  esVal: string | undefined,
  frVal: string | undefined,
  fallback: string
): string {
  if (lang === 'fr') return frVal || esVal || fallback;
  return esVal || fallback;
}

function buildLanguage(base: typeof esBase, lang: Language): typeof esBase {
  return {
    ...base,
    home: {
      ...base.home,
      badge: pick(lang, pageHome.badge_es, pageHome.badge_fr, base.home.badge),
      heroTitle: pick(lang, pageHome.heroTitle_es, pageHome.heroTitle_fr, base.home.heroTitle),
      heroSubtitle: pick(lang, pageHome.heroSubtitle_es, pageHome.heroSubtitle_fr, base.home.heroSubtitle),
      contextTitle: pick(lang, pageHome.contextTitle_es, pageHome.contextTitle_fr, base.home.contextTitle),
      contextP1: pick(lang, pageHome.contextP1_es, pageHome.contextP1_fr, base.home.contextP1),
      contextP2: pick(lang, pageHome.contextP2_es, pageHome.contextP2_fr, base.home.contextP2),
      calendarTitle: pick(lang, pageHome.calendarTitle_es, pageHome.calendarTitle_fr, base.home.calendarTitle),
      calendarDescription: pick(
        lang,
        pageHome.calendarDescription_es,
        pageHome.calendarDescription_fr,
        base.home.calendarDescription
      ),
      finalCtaTitle: pick(lang, pageHome.finalCtaTitle_es, pageHome.finalCtaTitle_fr, base.home.finalCtaTitle),
      finalCtaSubtitle: pick(
        lang,
        pageHome.finalCtaSubtitle_es,
        pageHome.finalCtaSubtitle_fr,
        base.home.finalCtaSubtitle
      ),
    },
    about: {
      ...base.about,
      title: pick(lang, pageAbout.title_es, pageAbout.title_fr, base.about.title),
      subtitle: pick(lang, pageAbout.subtitle_es, pageAbout.subtitle_fr, base.about.subtitle),
      storyTitle: pick(lang, pageAbout.storyTitle_es, pageAbout.storyTitle_fr, base.about.storyTitle),
      storyP1: pick(lang, pageAbout.storyP1_es, pageAbout.storyP1_fr, base.about.storyP1),
      storyP2: pick(lang, pageAbout.storyP2_es, pageAbout.storyP2_fr, base.about.storyP2),
    },
    projects: {
      ...base.projects,
      title: pick(lang, pageProjects.title_es, pageProjects.title_fr, base.projects.title),
      subtitle: pick(lang, pageProjects.subtitle_es, pageProjects.subtitle_fr, base.projects.subtitle),
    },
    stays: {
      ...base.stays,
      title: pick(lang, pageStays.title_es, pageStays.title_fr, base.stays.title),
      subtitle: pick(lang, pageStays.subtitle_es, pageStays.subtitle_fr, base.stays.subtitle),
      ctaTitle: pick(lang, pageStays.ctaTitle_es, pageStays.ctaTitle_fr, base.stays.ctaTitle),
      ctaDesc: pick(lang, pageStays.ctaDesc_es, pageStays.ctaDesc_fr, base.stays.ctaDesc),
      pdfButton: pick(lang, pageStays.pdfButton_es, pageStays.pdfButton_fr, base.stays.pdfButton),
    },
    donate: {
      ...base.donate,
      title: pick(lang, pageDonate.title_es, pageDonate.title_fr, base.donate.title),
      subtitle: pick(lang, pageDonate.subtitle_es, pageDonate.subtitle_fr, base.donate.subtitle),
      bankTitle: pick(lang, pageDonate.bankTitle_es, pageDonate.bankTitle_fr, base.donate.bankTitle),
      bankSubtitle: pick(lang, pageDonate.bankSubtitle_es, pageDonate.bankSubtitle_fr, base.donate.bankSubtitle),
    },
    contact: {
      ...base.contact,
      title: pick(lang, pageContact.title_es, pageContact.title_fr, base.contact.title),
      subtitle: pick(lang, pageContact.subtitle_es, pageContact.subtitle_fr, base.contact.subtitle),
    },
  };
}

export const translations = {
  es: buildLanguage(esBase, 'es'),
  fr: buildLanguage(frBase, 'fr'),
} as const;

export type Translations = typeof esBase;
