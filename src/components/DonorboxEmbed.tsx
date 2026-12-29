import { useLanguage } from '../context/LanguageContext';
import { buildDonorboxEmbedUrl } from '../config/donorbox';
import { useDonorboxScript } from '../hooks/useDonorboxScript';

interface DonorboxEmbedProps {
  /** URL de la campaña de Donorbox (https://donorbox.org/... o https://donorbox.org/embed/...) */
  campaignUrl: string;
}

/**
 * Iframe oficial de Donorbox sincronizado automáticamente con el idioma activo (ES / FR).
 */
export function DonorboxEmbed({ campaignUrl }: DonorboxEmbedProps) {
  const { lang } = useLanguage();
  const embedUrl = buildDonorboxEmbedUrl(campaignUrl, lang);

  useDonorboxScript(Boolean(embedUrl));

  if (!embedUrl) return null;

  return (
    <div className="mx-auto flex w-full max-w-[520px] justify-center overflow-hidden rounded-lg border border-sand-deep bg-white p-3 shadow-xs sm:p-5">
      <iframe
        key={embedUrl}
        src={embedUrl}
        name="donorbox"
        allow="payment"
        title="Donorbox"
        width="100%"
        height="720"
        className="min-h-[680px] w-full max-w-[500px] min-w-[280px] border-0"
      />
    </div>
  );
}
