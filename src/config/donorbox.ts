import organizationData from '../content/organization.json';
import type { Language } from '../i18n/translations';

export const DEMO_DONORBOX_URL = 'https://donorbox.org/embed/rebel-idealist';

interface DonorboxCmsConfig {
  enableDonorbox?: boolean;
  campaignUrl?: string;
  defaultInterval?: string;
  paypalExpress?: boolean;
}

const cmsDonorbox: DonorboxCmsConfig | undefined = (
  organizationData as { donorbox?: DonorboxCmsConfig }
).donorbox;

const envCampaignUrl = (import.meta.env.VITE_DONORBOX_CAMPAIGN_URL || '').trim();
const envDefaultInterval = (import.meta.env.VITE_DONORBOX_DEFAULT_INTERVAL || '').trim();
const envPaypalExpress = import.meta.env.VITE_DONORBOX_PAYPAL_EXPRESS;
const envEnableDonorbox =
  import.meta.env.VITE_ENABLE_DONORBOX ?? import.meta.env.VITE_DONORBOX_SHOW_IN_DONATE_PAGE;

const campaignUrl = envCampaignUrl || (cmsDonorbox?.campaignUrl || '').trim();
const defaultInterval = envDefaultInterval || cmsDonorbox?.defaultInterval || 'm';
const paypalExpress =
  envPaypalExpress !== undefined
    ? envPaypalExpress.toLowerCase() === 'true'
    : Boolean(cmsDonorbox?.paypalExpress);
const enableDonorbox =
  envEnableDonorbox !== undefined
    ? envEnableDonorbox.toLowerCase() === 'true'
    : Boolean(cmsDonorbox?.enableDonorbox);

export const DONORBOX_CONFIG = {
  enableDonorbox,
  campaignUrl,
  activeCampaignUrl: campaignUrl || DEMO_DONORBOX_URL,
  isConfigured: Boolean(campaignUrl),
  defaultInterval,
  paypalExpress,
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
    parsed.searchParams.set('language', lang);
    if (interval && !parsed.searchParams.has('default_interval')) {
      parsed.searchParams.set('default_interval', interval);
    }
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
