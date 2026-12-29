import { useState } from 'react';
import { ExternalLink, Heart, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  buildDonorboxCheckoutUrl,
  DONORBOX_CONFIG,
  type DonorboxInterval,
} from '../config/donorbox';

interface DonorboxWidgetProps {
  campaignUrl: string;
}

/**
 * Selector nativo de donación integrado con la estética de la web.
 * Abre la pasarela segura de Donorbox con importe, frecuencia (Mensual, Anual, Puntual) e idioma preseleccionados.
 */
export function DonorboxWidget({ campaignUrl }: DonorboxWidgetProps) {
  const { lang, t } = useLanguage();
  const presetAmounts = DONORBOX_CONFIG.presetAmounts;
  const defaultSelected = presetAmounts[1] ?? presetAmounts[0] ?? 10;

  const [interval, setInterval] = useState<DonorboxInterval>(
    DONORBOX_CONFIG.defaultInterval
  );
  const [selectedAmount, setSelectedAmount] = useState<number>(defaultSelected);
  const [customAmount, setCustomAmount] = useState<string>('');

  const parsedCustom = Number(customAmount.replace(',', '.'));
  const activeAmount =
    customAmount.trim() !== '' && Number.isFinite(parsedCustom) && parsedCustom > 0
      ? parsedCustom
      : selectedAmount;

  const checkoutUrl = buildDonorboxCheckoutUrl(campaignUrl, {
    lang,
    amount: activeAmount,
    interval,
  });

  const formattedAmount = Number.isInteger(activeAmount)
    ? `${activeAmount} €`
    : `${activeAmount.toFixed(2).replace('.', ',')} €`;

  const intervalSuffix =
    interval === 'm'
      ? t.donate.perMonthSuffix
      : interval === 'a'
        ? t.donate.perYearSuffix
        : '';

  const ctaLabel = `${t.donate.donateButtonPrefix} ${formattedAmount}${intervalSuffix}`;

  const intervalOptions: { value: DonorboxInterval; label: string }[] = [
    { value: 'o', label: t.donate.oneTime },
    { value: 'm', label: t.donate.monthly },
    { value: 'a', label: t.donate.annual },
  ];

  return (
    <div className="space-y-6">
      {/* Selector de frecuencia: Mensual / Anual / Puntual */}
      <div
        className="grid grid-cols-3 gap-1.5 rounded-md border border-sand-deep bg-sand p-1"
        role="group"
        aria-label={t.donate.frequencyLabel}
      >
        {intervalOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setInterval(opt.value)}
            className={`rounded px-2 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              interval === opt.value
                ? 'bg-forest text-white shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Importes sugeridos */}
      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {t.donate.selectAmountLabel}
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {presetAmounts.map((amount) => {
            const isActive = customAmount.trim() === '' && selectedAmount === amount;
            return (
              <button
                key={amount}
                type="button"
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
                className={`rounded-md border py-3 text-base font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'border-forest bg-forest/10 text-forest'
                    : 'border-sand-deep bg-white text-ink hover:border-slate-400'
                }`}
              >
                {amount} €
              </button>
            );
          })}
        </div>
      </div>

      {/* Importe libre */}
      <div>
        <label
          htmlFor="donorbox-custom-amount"
          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
        >
          {t.donate.customAmountLabel}
        </label>
        <div className="relative mt-1.5">
          <input
            id="donorbox-custom-amount"
            type="number"
            min="1"
            step="1"
            inputMode="decimal"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder={t.donate.customAmountPlaceholder}
            className="w-full rounded-md border border-sand-deep bg-sand/50 py-2.5 pl-4 pr-10 text-base font-semibold text-ink outline-none transition-colors focus:border-forest focus:bg-white"
          />
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-bold text-ink-muted">
            €
          </span>
        </div>
      </div>

      {/* Botón hacia Donorbox */}
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-md bg-terracotta px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-terracotta-dark"
      >
        <Heart className="h-4 w-4 fill-current" />
        <span>{ctaLabel}</span>
        <ExternalLink className="h-4 w-4 opacity-85" />
      </a>

      {/* Nota de seguridad */}
      <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
        <span>{t.donate.securePaymentNote}</span>
      </p>
    </div>
  );
}
