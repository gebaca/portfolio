import type { Lang } from './meta.ts';

const STORAGE_KEY = 'lang';
// Quien navega en estos idiomas casi siempre prefiere el español al inglés
const READS_SPANISH = ['es', 'ca', 'gl', 'eu'];

/** El primer idioma del navegador que tenga versión en la web; si no, inglés. */
export function detectLang(languages: readonly string[]): Lang {
  for (const language of languages) {
    const code = language.toLowerCase().split('-')[0];
    if (READS_SPANISH.includes(code)) return 'es';
    if (code === 'en') return 'en';
  }
  return 'en';
}

/** Lo que elige la persona con el enlace de idioma manda sobre el navegador. */
export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Sin almacenamiento: se volverá a detectar en la próxima visita
  }
}

function savedLang(): Lang | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'es' ? saved : null;
  } catch {
    return null;
  }
}

/**
 * Se llama una vez, antes de pintar. Solo cambia las direcciones sin idioma
 * (/ y /archive): un enlace a /es se abre en español para todo el mundo.
 */
export function applyPreferredLang() {
  const { pathname, search, hash } = window.location;
  if (!/^\/(archive\/?)?$/.test(pathname)) return;
  if ((savedLang() ?? detectLang(navigator.languages)) !== 'es') return;
  const path = pathname === '/' ? '/es' : `/es${pathname}`;
  window.history.replaceState(null, '', path + search + hash);
}
