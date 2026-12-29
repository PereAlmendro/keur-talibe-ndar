import organizationData from '../content/organization.json';
import type { Language } from '../i18n/translations';

export const DEMO_DONORBOX_URL = 'https://donorbox.org/rebel-idealist';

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

interface CheckoutUrlOptions {
  lang: Language;
  amount: number;
  interval: 'o' | 'm';
}

/**
 * Construye la URL oficial de checkout alojado de Donorbox con importe,
 * frecuencia (puntual/mensual) e idioma (es/fr) ya preseleccionados.
 */
export function buildDonorboxCheckoutUrl(
  rawUrl: string,
  { lang, amount, interval }: CheckoutUrlOptions
): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    // Si alguien pegó una URL con /embed/, la limpiamos a la página alojada de Donorbox
    parsed.pathname = parsed.pathname.replace(/^\/embed\//, '/');
    if (amount > 0) {
      parsed.searchParams.set('amount', String(amount));
    }
    parsed.searchParams.set('default_interval', interval);
    parsed.searchParams.set('language', lang);
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
