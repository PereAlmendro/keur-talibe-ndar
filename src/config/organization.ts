import organizationData from '../content/organization.json';

/**
 * Configuración centralizada de Keur Talibé Ndar.
 * Los valores se editan visualmente desde Pages CMS (src/content/organization.json)
 * y pueden sobrescribirse opcionalmente mediante variables de entorno VITE_* en Vercel.
 */
export const ORGANIZATION = {
  ...organizationData,
  instagramUrl:
    import.meta.env.VITE_INSTAGRAM_URL || organizationData.instagramUrl,
  calendarFormUrl:
    import.meta.env.VITE_CALENDAR_FORM_URL || organizationData.calendarFormUrl,
  staysPdfUrl:
    import.meta.env.VITE_STAYS_PDF_URL || organizationData.staysPdfUrl,
  donorboxCampaignUrl:
    import.meta.env.VITE_DONORBOX_CAMPAIGN_URL ||
    organizationData.donorboxCampaignUrl,
} as const;
