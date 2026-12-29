import { useEffect } from 'react';
import { DEMO_DONORBOX_URL, DONORBOX_CONFIG } from '../config/donorbox';
import { DonatePage } from './DonatePage';

/**
 * Vista previa de producción de la página Asóciate con Donorbox integrado (/preview-donorbox).
 * Mantiene el mismo diseño final que /asociate, sin textos ni paneles de prueba,
 * y permanece oculta de buscadores (noindex, nofollow).
 */
export function PreviewDonorboxPage() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const url = DONORBOX_CONFIG.campaignUrl || DEMO_DONORBOX_URL;

  return <DonatePage forceDonorboxUrl={url} />;
}
