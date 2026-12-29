/**
 * Valida que una URL externa editable desde el CMS o variables de entorno
 * utilice estrictamente el protocolo HTTPS, evitando esquemas peligrosos
 * (como javascript: o data:) en enlaces <a>.
 */
export function safeHttpsUrl(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return '';
    return parsed.toString();
  } catch {
    return '';
  }
}
