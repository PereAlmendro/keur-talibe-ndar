import organizationData from '../content/organization.json';
import { ORGANIZATION } from './organization';
import { safeHttpsUrl } from '../lib/safeUrl';
import type { Language } from '../i18n/translations';

export type DonorboxInterval = 'm' | 'a' | 'o';

interface DonorboxCmsConfig {
  enableDonorbox?: boolean;
  campaignUrl?: string;
  presetAmounts?: string;
  defaultInterval?: string;
}

const cmsDonorbox: DonorboxCmsConfig | undefined = (
  organizationData as { donorbox?: DonorboxCmsConfig }
).donorbox;

const envCampaignUrl = (import.meta.env.VITE_DONORBOX_CAMPAIGN_URL || '').trim();
const envDefaultInterval = (import.meta.env.VITE_DONORBOX_DEFAULT_INTERVAL || '').trim();
const envEnableDonorbox =
  import.meta.env.VITE_ENABLE_DONORBOX ?? import.meta.env.VITE_DONORBOX_SHOW_IN_DONATE_PAGE;

function normalizeInterval(raw?: string): DonorboxInterval {
  if (raw === 'o' || raw === 'a' || raw === 'm') return raw;
  return 'm';
}

const campaignUrl = safeHttpsUrl(envCampaignUrl || cmsDonorbox?.campaignUrl);
const defaultInterval: DonorboxInterval = normalizeInterval(
  envDefaultInterval || cmsDonorbox?.defaultInterval
);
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
  /** Solo se activa en producción si el flag está en true Y existe una URL https:// real */
  isActive: enableDonorbox && Boolean(campaignUrl),
  presetAmounts,
  defaultInterval,
} as const;

export const HAS_ACTIVE_PAYMENT_METHOD =
  DONORBOX_CONFIG.isActive || ORGANIZATION.bankTransfer.enableBankTransfer;

/** Si ni Donorbox ni transferencia bancaria están activos, los botones "Asóciate" redirigen a /contacto */
export const DONATE_CTA_PATH = HAS_ACTIVE_PAYMENT_METHOD
  ? '/asociate'
  : '/contacto';

interface CheckoutUrlOptions {
  lang: Language;
  amount: number;
  interval: DonorboxInterval;
}

/**
 * Construye la URL oficial de checkout alojado de Donorbox con importe,
 * frecuencia (puntual/mensual/anual) e idioma (es/fr) ya preseleccionados.
 */
export function buildDonorboxCheckoutUrl(
  rawUrl: string,
  { lang, amount, interval }: CheckoutUrlOptions
): string {
  const safe = safeHttpsUrl(rawUrl);
  if (!safe) return '';

  try {
    const parsed = new URL(safe);
    parsed.pathname = parsed.pathname.replace(/^\/embed\//, '/');
    if (amount > 0) {
      parsed.searchParams.set('amount', String(amount));
    }
    parsed.searchParams.set('default_interval', interval);
    parsed.searchParams.set('language', lang);
    return parsed.toString();
  } catch {
    return '';
  }
}
