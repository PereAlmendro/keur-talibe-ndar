import organizationData from '../content/organization.json';
import type { Language } from '../i18n/translations';

export const DEMO_DONORBOX_URL = 'https://donorbox.org/rebel-idealist';

interface DonorboxCmsConfig {
  enableDonorbox?: boolean;
  campaignUrl?: string;
  presetAmounts?: string;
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

export type DonorboxInterval = 'm' | 'a' | 'o';

function normalizeInterval(raw?: string): DonorboxInterval {
  if (raw === 'o' || raw === 'a' || raw === 'm') return raw;
  return 'm';
}

const campaignUrl = envCampaignUrl || (cmsDonorbox?.campaignUrl || '').trim();
const defaultInterval: DonorboxInterval = normalizeInterval(
  envDefaultInterval || cmsDonorbox?.defaultInterval
);
const paypalExpress =
  envPaypalExpress !== undefined
    ? envPaypalExpress.toLowerCase() === 'true'
    : Boolean(cmsDonorbox?.paypalExpress);
const enableDonorbox =
  envEnableDonorbox !== undefined
    ? envEnableDonorbox.toLowerCase() === 'true'
    : Boolean(cmsDonorbox?.enableDonorbox);

const DEFAULT_PRESET_AMOUNTS = [5, 10, 25, 50];

function parsePresetAmounts(raw?: string): number[] {
  if (!raw) return DEFAULT_PRESET_AMOUNTS;
  const parsed = raw
    .split(',')
    .map((s) => Number(s.trim().replace(',', '.')))
    .filter((n) => Number.isFinite(n) && n > 0);
  return parsed.length > 0 ? parsed : DEFAULT_PRESET_AMOUNTS;
}

const presetAmounts = parsePresetAmounts(
  import.meta.env.VITE_DONORBOX_PRESET_AMOUNTS || cmsDonorbox?.presetAmounts
);

export const DONORBOX_CONFIG = {
  enableDonorbox,
  campaignUrl,
  activeCampaignUrl: campaignUrl || DEMO_DONORBOX_URL,
  isConfigured: Boolean(campaignUrl),
  presetAmounts,
  defaultInterval,
  paypalExpress,
} as const;

interface CheckoutUrlOptions {
  lang: Language;
  amount: number;
  interval: DonorboxInterval;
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
