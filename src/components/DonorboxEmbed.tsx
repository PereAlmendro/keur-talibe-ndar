import { useLanguage } from '../context/LanguageContext';
import { buildDonorboxEmbedUrl } from '../config/donorbox';
import { useDonorboxScript } from '../hooks/useDonorboxScript';

interface DonorboxEmbedProps {
  /** URL de la campaña de Donorbox (https://donorbox.org/... o https://donorbox.org/embed/...) */
  campaignUrl: string;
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
    <div className="flex w-full justify-center overflow-hidden">
      <iframe
        key={embedUrl}
        src={embedUrl}
        name="donorbox"
        allow="payment"
        title="Donorbox"
        width="100%"
        height="720"
        scrolling="no"
        className="min-h-[680px] w-full max-w-[500px] min-w-[250px] border-0 sm:min-h-[720px]"
      />
    </div>
  );
}
