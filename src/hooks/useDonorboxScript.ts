import { useEffect } from 'react';

const DONORBOX_SCRIPT_ID = 'donorbox-widget-script';
const DONORBOX_SCRIPT_SRC = 'https://donorbox.org/widget.js';

/**
 * Carga de forma segura el script oficial de Donorbox una única vez,
 * compatible con React Router y React StrictMode.
 */
export function useDonorboxScript(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (document.getElementById(DONORBOX_SCRIPT_ID)) return;

    const script = document.createElement('script');
    script.id = DONORBOX_SCRIPT_ID;
    script.src = DONORBOX_SCRIPT_SRC;
    script.async = true;
    script.setAttribute('paypalExpress', 'false');
    document.body.appendChild(script);
  }, [enabled]);
}

/**
 * Convierte una URL estándar de campaña (https://donorbox.org/mi-campana)
 * al formato de iframe oficial (https://donorbox.org/embed/mi-campana).
 */
export function toDonorboxEmbedUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (!parsed.pathname.startsWith('/embed/')) {
      parsed.pathname = `/embed${parsed.pathname.startsWith('/') ? '' : '/'}${parsed.pathname.replace(/^\//, '')}`;
    }
    return parsed.toString();
  } catch {
    return trimmed;
  }
}
