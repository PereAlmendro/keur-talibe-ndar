import { useState } from 'react';
import { Check, Heart, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { toDonorboxEmbedUrl, useDonorboxScript } from '../hooks/useDonorboxScript';

interface DonorboxEmbedProps {
  /** URL de campaña real de Donorbox. Si está vacía, muestra un simulador visual. */
  campaignUrl?: string;
}

const AMOUNTS = [10, 25, 50, 100];

export function DonorboxEmbed({ campaignUrl = '' }: DonorboxEmbedProps) {
  const { t } = useLanguage();
  const hasRealUrl = Boolean(campaignUrl.trim());
  const embedUrl = toDonorboxEmbedUrl(campaignUrl);

  useDonorboxScript(hasRealUrl);

  // Estado del simulador visual (cuando aún no hay cuenta de Donorbox configurada)
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('monthly');
  const [amount, setAmount] = useState<number>(25);
  const [coverFees, setCoverFees] = useState<boolean>(true);
  const [submittedDemo, setSubmittedDemo] = useState<boolean>(false);

  if (hasRealUrl) {
    return (
      <div className="flex justify-center rounded-2xl border border-sand-deep bg-white p-4 shadow-sm">
        <iframe
          src={embedUrl}
          name="donorbox"
          allow="payment"
          title="Donorbox Donation Form"
          className="min-h-[680px] w-full max-w-[500px] border-0"
        />
      </div>
    );
  }

  const estimatedFee = Number((amount * 0.045 + 0.25).toFixed(2));
  const total = coverFees ? (amount + estimatedFee).toFixed(2) : amount.toFixed(2);

  return (
    <div className="mx-auto max-w-[460px] overflow-hidden rounded-2xl border border-sand-deep bg-white shadow-lg shadow-ink/5">
      {/* Banner de simulador */}
      <div className="bg-amber-50 px-4 py-2.5 text-center text-xs font-semibold text-amber-900 border-b border-amber-200">
        {t.previewDonorbox.demoBanner}
      </div>

      <div className="space-y-5 p-6">
        {/* Frecuencia */}
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-sand p-1">
          <button
            type="button"
            onClick={() => {
              setFrequency('once');
              setSubmittedDemo(false);
            }}
            className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
              frequency === 'once'
                ? 'bg-white text-ink shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t.previewDonorbox.demoOneTime}
          </button>
          <button
            type="button"
            onClick={() => {
              setFrequency('monthly');
              setSubmittedDemo(false);
            }}
            className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
              frequency === 'monthly'
                ? 'bg-forest text-white shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t.previewDonorbox.demoMonthly}
          </button>
        </div>

        {/* Importes */}
        <div className="grid grid-cols-4 gap-2">
          {AMOUNTS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setAmount(value);
                setSubmittedDemo(false);
              }}
              className={`rounded-xl border py-3 text-sm font-bold transition-colors cursor-pointer ${
                amount === value
                  ? 'border-forest bg-forest/10 text-forest'
                  : 'border-sand-deep bg-white text-ink hover:border-forest/40'
              }`}
            >
              {value} €
            </button>
          ))}
        </div>

        {/* Casilla cubrir comisiones */}
        <label className="flex items-start gap-3 rounded-xl bg-sand/70 p-3.5 text-xs leading-relaxed text-ink-muted cursor-pointer">
          <input
            type="checkbox"
            checked={coverFees}
            onChange={(e) => setCoverFees(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-forest"
          />
          <span>{t.previewDonorbox.demoCoverFees}</span>
        </label>

        {/* Botón demo */}
        <button
          type="button"
          onClick={() => setSubmittedDemo(true)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-terracotta-dark cursor-pointer"
        >
          <Heart className="h-4 w-4 fill-current" />
          {t.previewDonorbox.demoSubmit} · {total} €
        </button>

        {submittedDemo && (
          <div className="flex items-start gap-2 rounded-xl border border-forest/25 bg-forest/5 p-3 text-xs text-forest">
            <Check className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t.previewDonorbox.popupDemoAlert}</span>
          </div>
        )}

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-muted">
          <Lock className="h-3.5 w-3.5" />
          {t.previewDonorbox.demoFootnote}
        </p>
      </div>
    </div>
  );
}
