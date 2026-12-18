import esBase from '../content/translations/es.json';
import frBase from '../content/translations/fr.json';
import pagesEs from '../content/pages-es.json';
import pagesFr from '../content/pages-fr.json';

export type Language = 'es' | 'fr';

function mergeTranslations<T extends typeof esBase>(
  base: T,
  overrides: typeof pagesEs
): T {
  return {
    ...base,
    home: { ...base.home, ...overrides.home },
    about: { ...base.about, ...overrides.about },
    projects: {
      ...base.projects,
      ...overrides.projects,
      items:
        overrides.projects.items && overrides.projects.items.length > 0
          ? overrides.projects.items
          : base.projects.items,
    },
    stays: { ...base.stays, ...overrides.stays },
    donate: { ...base.donate, ...overrides.donate },
  };
}

export const translations = {
  es: mergeTranslations(esBase, pagesEs),
  fr: mergeTranslations(frBase, pagesFr),
} as const;

export type Translations = typeof esBase;
