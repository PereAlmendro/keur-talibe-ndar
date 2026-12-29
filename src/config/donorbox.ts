import organizationData from '../content/organization.json';
import type { Language } from '../i18n/translations';

export const DEMO_DONORBOX_URL = 'https://donorbox.org/embed/rebel-idealist';

const cmsDonorbox = organizationData.donorbox;

const envCampaignUrl = (import.meta.env.VITE_DONORBOX_CAMPAIGN_URL || '').trim();
const envDefaultInterval = (import.meta.env.VITE_DONORBOX_DEFAULT_INTERVAL || '').trim();
const envPaypalExpress = import.meta.env.VITE_DONORBOX_PAYPAL_EXPRESS;
const envShowInDonatePage = import.meta.env.VITE_DONORBOX_SHOW_IN_DONATE_PAGE;

const campaignUrl = envCampaignUrl || (cmsDonorbox?.campaignUrl || '').trim();
const defaultInterval = envDefaultInterval || cmsDonorbox?.defaultInterval || 'm';
const paypalExpress =
  envPaypalExpress !== undefined
    ? envPaypalExpress.toLowerCase() === 'true'
    : Boolean(cmsDonorbox?.paypalExpress);
const showInDonatePageFlag =
  envShowInDonatePage !== undefined
    ? envShowInDonatePage.toLowerCase() === 'true'
    : Boolean(cmsDonorbox?.showInDonatePage);

export const DONORBOX_CONFIG = {
  campaignUrl,
  isConfigured: Boolean(campaignUrl),
  defaultInterval,
  paypalExpress,
  showInDonatePage: showInDonatePageFlag && Boolean(campaignUrl),
} as const;

/**
 * Normaliza cualquier URL de campaña de Donorbox (p. ej. https://donorbox.org/mi-campana)
 * al formato de iframe oficial (https://donorbox.org/embed/mi-campana) y añade
 * los parámetros de idioma (es / fr) e intervalo por defecto.
 */
export function buildDonorboxEmbedUrl(
  rawUrl: string,
  lang: Language,
  interval = DONORBOX_CONFIG.defaultInterval
): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    const cleanPath = parsed.pathname.replace(/^\/+/, '');
    if (!cleanPath.startsWith('embed/')) {
      parsed.pathname = `/embed/${cleanPath}`;
    }
    if (!parsed.searchParams.has('language')) {
      parsed.searchParams.set('language', lang);
    }
    if (interval && !parsed.searchParams.has('default_interval')) {
      parsed.searchParams.set('default_interval', interval);
    }
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
