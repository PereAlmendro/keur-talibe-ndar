import organizationData from '../content/organization.json';
import { safeHttpsUrl } from '../lib/safeUrl';

interface LocalizedPair {
  es?: string;
  fr?: string;
}

interface OrganizationCmsData {
  logo?: string;
  name?: string;
  shortName?: string;
  foundedYear?: number;
  email?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  calendarFormUrl?: string;
  staysPdfUrl?: string;
  tagline?: LocalizedPair;
  location?: {
    neighborhood?: string;
    city?: string;
    country?: LocalizedPair;
    full?: LocalizedPair;
  };
  bankTransfer?: {
    enableBankTransfer?: boolean;
    accountHolder?: string;
    bankName?: string;
    iban?: string;
    bic?: string;
    conceptExample?: LocalizedPair;
  };
}

const raw = organizationData as OrganizationCmsData;

/**
 * Configuración centralizada de Keur Talibé Ndar.
 * Tipado defensivo con valores de respaldo para evitar errores de build
 * si Pages CMS omite algún campo opcional al guardarlo vacío.
 */
export const ORGANIZATION = {
  logo: raw.logo || '/images/logo.svg',
  name: raw.name || 'Keur Talibé Ndar',
  shortName: raw.shortName || 'KTN',
  foundedYear: raw.foundedYear ?? 2018,
  email: raw.email || 'keurtalibendar@gmail.com',
  instagramHandle: raw.instagramHandle || '@keur_talibe_ndar',
  instagramUrl:
    safeHttpsUrl(import.meta.env.VITE_INSTAGRAM_URL || raw.instagramUrl) ||
    'https://www.instagram.com/keur_talibe_ndar/',
  calendarFormUrl:
    safeHttpsUrl(import.meta.env.VITE_CALENDAR_FORM_URL || raw.calendarFormUrl) ||
    'https://forms.gle/A1Vwb8VUpzTW8bNT6',
  staysPdfUrl:
    safeHttpsUrl(import.meta.env.VITE_STAYS_PDF_URL || raw.staysPdfUrl) ||
    'https://drive.google.com/file/d/1qXS9buy6vb5TvyjiNpCoanHJLleE6d5N/view',
  tagline: {
    es: raw.tagline?.es || 'Asociación de apoyo a los niños talibés',
    fr: raw.tagline?.fr || "Association d'appui aux enfants talibés",
  },
  location: {
    neighborhood: raw.location?.neighborhood || 'Pikine',
    city: raw.location?.city || 'Saint-Louis',
    country: {
      es: raw.location?.country?.es || 'Senegal',
      fr: raw.location?.country?.fr || 'Sénégal',
    },
    full: {
      es: raw.location?.full?.es || 'Pikine, Saint-Louis, Senegal',
      fr: raw.location?.full?.fr || 'Pikine, Saint-Louis, Sénégal',
    },
  },
  bankTransfer: {
    enableBankTransfer: raw.bankTransfer?.enableBankTransfer ?? true,
    accountHolder: raw.bankTransfer?.accountHolder || 'Asociación Keur Talibé Ndar',
    bankName: raw.bankTransfer?.bankName || '',
    iban: raw.bankTransfer?.iban || '',
    bic: raw.bankTransfer?.bic || '',
    conceptExample: {
      es: raw.bankTransfer?.conceptExample?.es || 'Donación Keur Talibé Ndar',
      fr: raw.bankTransfer?.conceptExample?.fr || 'Don Keur Talibé Ndar',
    },
  },
} as const;
