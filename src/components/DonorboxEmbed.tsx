import { useLanguage } from '../context/LanguageContext';
import { buildDonorboxEmbedUrl } from '../config/donorbox';
import { useDonorboxScript } from '../hooks/useDonorboxScript';

interface DonorboxEmbedProps {
  /** URL de la campaña de Donorbox (https://donorbox.org/... o https://donorbox.org/embed/...) */
  campaignUrl: string;
}

declare global {
  interface Window {
    donorbox?: {
      resizeDonationWidget?: () => void;
    };
  }
}

/**
 * Iframe oficial de Donorbox optimizado para móvil y escritorio,
 * sincronizado automáticamente con el idioma activo (ES / FR).
 */
export function DonorboxEmbed({ campaignUrl }: DonorboxEmbedProps) {
  const { lang } = useLanguage();
  const embedUrl = buildDonorboxEmbedUrl(campaignUrl, lang);

  useDonorboxScript(Boolean(embedUrl));

  if (!embedUrl) return null;

  return (
    <div className="mx-auto w-full max-w-[500px]">
      <iframe
        key={embedUrl}
        src={embedUrl}
        name="donorbox"
        allow="payment"
        title="Donorbox"
        width="100%"
        height="900"
        onLoad={() => window.donorbox?.resizeDonationWidget?.()}
        style={{
          width: '100%',
          maxWidth: '500px',
          minWidth: '250px',
          maxHeight: 'none',
        }}
        className="block min-h-[860px] w-full border-0"
      />
    </div>
  );
}
