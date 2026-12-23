/**
 * Los briefs viven en el subdominio brief.marlocomunica.com.ar.
 * En ese host las rutas van sin prefijo (/redes); en cualquier otro host
 * (dominio principal, previews de Vercel, local) cuelgan de /brief.
 */
export const BRIEF_HOST = 'brief.marlocomunica.com.ar';
const MAIN_HOSTS = new Set(['marlocomunica.com.ar', 'www.marlocomunica.com.ar']);

const hostname = () => (typeof window === 'undefined' ? '' : window.location.hostname);

export const isBriefHost = () => hostname().startsWith('brief.');

/** Ruta interna (para <Link>) dentro de la app de briefs. */
export const briefPath = (slug = '') =>
  isBriefHost() ? `/${slug}` : `/brief${slug ? `/${slug}` : ''}`;

/** Link desde la landing hacia un brief. */
export const briefHref = (slug = '') => {
  if (MAIN_HOSTS.has(hostname())) return `https://${BRIEF_HOST}/${slug}`;
  return briefPath(slug);
};

/** Link de vuelta a la landing desde el subdominio. */
export const landingHref = () => (isBriefHost() ? 'https://www.marlocomunica.com.ar' : '/');
