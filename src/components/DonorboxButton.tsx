import { useState, type ReactNode } from 'react';
import { Heart } from 'lucide-react';
import { useDonorboxScript } from '../hooks/useDonorboxScript';
import { useLanguage } from '../context/LanguageContext';

interface DonorboxButtonProps {
  /** URL de campaña de Donorbox (https://donorbox.org/...). */
  campaignUrl?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Botón que dispara el modal popup oficial de Donorbox mediante
 * la clase `.custom-dbox-popup` cuando hay una campaña configurada.
 */
export function DonorboxButton({
  campaignUrl = '',
  children,
  className = '',
}: DonorboxButtonProps) {
  const { t } = useLanguage();
  const hasRealUrl = Boolean(campaignUrl.trim());
  const [showDemoNotice, setShowDemoNotice] = useState(false);

  useDonorboxScript(hasRealUrl);

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-dark hover:shadow cursor-pointer';

  if (hasRealUrl) {
    return (
      <a
        href={campaignUrl.trim()}
        className={`custom-dbox-popup ${baseStyles} ${className}`}
      >
        <Heart className="h-4 w-4 fill-current" />
        {children || t.previewDonorbox.popupButtonLabel}
      </a>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setShowDemoNotice((prev) => !prev)}
        className={`${baseStyles} ${className}`}
      >
        <Heart className="h-4 w-4 fill-current" />
        {children || t.previewDonorbox.popupButtonLabel}
      </button>
      {showDemoNotice && (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
          {t.previewDonorbox.popupDemoAlert}
        </p>
      )}
    </div>
  );
}
