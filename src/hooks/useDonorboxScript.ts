import { useEffect } from 'react';
import { DONORBOX_CONFIG } from '../config/donorbox';

const DONORBOX_SCRIPT_ID = 'donorbox-widget-script';
const DONORBOX_SCRIPT_SRC = 'https://donorbox.org/widget.js';

/**
 * Inyecta de forma segura el script oficial de Donorbox una única vez,
 * compatible con React Router y React StrictMode.
 */
export function useDonorboxScript(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    if (document.getElementById(DONORBOX_SCRIPT_ID)) return;

    const script = document.createElement('script');
    script.id = DONORBOX_SCRIPT_ID;
    script.src = DONORBOX_SCRIPT_SRC;
    script.async = true;
    script.setAttribute(
      'paypalExpress',
      DONORBOX_CONFIG.paypalExpress ? 'true' : 'false'
    );
    document.body.appendChild(script);
  }, [enabled]);
}
