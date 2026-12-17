/**
 * Configuración centralizada de Keur Talibé Ndar.
 * Edita este único archivo para actualizar datos de contacto,
 * cuenta bancaria, enlaces externos o la URL de Donorbox en el futuro.
 */
export const ORGANIZATION = {
  name: 'Keur Talibé Ndar',
  shortName: 'KTN',
  tagline: {
    es: 'Asociación de apoyo a los niños talibés',
    fr: "Association d'appui aux enfants talibés",
  },
  location: {
    neighborhood: 'Pikine',
    city: 'Saint-Louis',
    country: {
      es: 'Senegal',
      fr: 'Sénégal',
    },
    full: {
      es: 'Pikine, Saint-Louis, Senegal',
      fr: 'Pikine, Saint-Louis, Sénégal',
    },
  },
  foundedYear: 2018,
  email: 'keurtalibendar@gmail.com',
  instagramHandle: '@keur_talibe_ndar',
  instagramUrl:
    import.meta.env.VITE_INSTAGRAM_URL ||
    'https://www.instagram.com/keur_talibe_ndar/',
  calendarFormUrl:
    import.meta.env.VITE_CALENDAR_FORM_URL ||
    'https://forms.gle/A1Vwb8VUpzTW8bNT6',
  staysPdfUrl:
    import.meta.env.VITE_STAYS_PDF_URL ||
    'https://drive.google.com/file/d/1qXS9buy6vb5TvyjiNpCoanHJLleE6d5N/view',

  /**
   * Datos bancarios mostrados en la página pública /colabora.
   * Sustituye estos valores temporales por los datos oficiales antes de publicar.
   */
  bankTransfer: {
    accountHolder: 'Asociación Keur Talibé Ndar',
    bankName: 'Entidad bancaria (pendiente de completar)',
    iban: 'ES00 0000 0000 0000 0000 0000',
    bic: 'XXXXXXXXXXX',
    conceptExample: {
      es: 'Donación Keur Talibé Ndar',
      fr: 'Don Keur Talibé Ndar',
    },
    isPlaceholder: true,
  },

  /**
   * URL de campaña de Donorbox (vacía por ahora; se usa en /preview-donorbox).
   * Cuando tengáis cuenta, añádela en Vercel como VITE_DONORBOX_CAMPAIGN_URL.
   */
  donorboxCampaignUrl: import.meta.env.VITE_DONORBOX_CAMPAIGN_URL || '',
} as const;
