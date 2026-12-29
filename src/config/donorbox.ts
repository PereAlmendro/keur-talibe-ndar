import type { Language } from '../i18n/translations';

export const DEMO_DONORBOX_URL = 'https://donorbox.org/embed/rebel-idealist';

const envCampaignUrl = (import.meta.env.VITE_DONORBOX_CAMPAIGN_URL || '').trim();
const envDefaultInterval = (import.meta.env.VITE_DONORBOX_DEFAULT_INTERVAL || 'm').trim();
const envPaypalExpress =
  (import.meta.env.VITE_DONORBOX_PAYPAL_EXPRESS || 'false').toLowerCase() === 'true';
const envShowInDonatePage =
  (import.meta.env.VITE_DONORBOX_SHOW_IN_DONATE_PAGE || 'false').toLowerCase() === 'true';

export const DONORBOX_CONFIG = {
  campaignUrl: envCampaignUrl,
  isConfigured: Boolean(envCampaignUrl),
  defaultInterval: envDefaultInterval,
  paypalExpress: envPaypalExpress,
  showInDonatePage: envShowInDonatePage && Boolean(envCampaignUrl),
} as const;

/**
 * Normaliza cualquier URL de campaña de Donorbox (p. ej. https://donorbox.org/mi-campana)
 * al formato de iframe oficial (https://donorbox.org/embed/mi-campana) y añade
 * los parámetros de idioma (es / fr) e intervalo por defecto.
 */
export function buildDonorboxEmbedUrl(
  rawUrl: string,
  lang: Language,
  defaultInterval = DONORBOX_CONFIG.defaultInterval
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
    if (defaultInterval && !parsed.searchParams.has('default_interval')) {
      parsed.searchParams.set('default_interval', defaultInterval);
    }
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
