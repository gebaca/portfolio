import { useLocation } from 'react-router-dom';
import type { Lang } from './meta';

export type { Lang } from './meta';

/** Un texto en los dos idiomas. */
export type Localized<T = string> = Record<Lang, T>;

/** El idioma sale de la dirección: /es y /es/... en español, el resto en inglés. */
export function useLang(): Lang {
  const { pathname } = useLocation();
  return /^\/es(\/|$)/.test(pathname) ? 'es' : 'en';
}

/** Dirección de una página en un idioma: ('es', '/archive') → '/es/archive' */
export function localPath(lang: Lang, path: string): string {
  if (lang === 'en') return path;
  return path.startsWith('/#') || path === '/' ? `/es${path.slice(1)}` : `/es${path}`;
}

const en = {
  skip: 'Skip to projects',
  headline: 'Frontend Developer with UX/UI design experience',
  intro:
    'I design and build interfaces that make complex software easy to understand. Looking for a frontend role, available now.',
  nav: 'In-page jump links',
  projects: 'Projects',
  experience: 'Experience',
  about: 'About',
  contact: 'Contact',
  allProjects: 'All projects',
  viewAll: 'View all projects',
  back: 'Back',
  project: 'Project',
  builtWith: 'Built with',
  link: 'Link',
  newTab: 'opens in a new tab',
  technologies: 'Technologies',
  letter: 'Read recommendation letter (PDF)',
  cv: 'View CV (PDF)',
  cvFile: '/docs/CV_GerardBC.pdf',
  profiles: 'Profiles and CV',
  email: 'Email',
  copy: 'copy',
  copied: 'copied',
  copyFailed: 'press Ctrl+C',
  copyField: { phone: 'Copy phone', email: 'Copy email' },
  copiedField: { phone: 'Phone copied', email: 'Email copied' },
  failedField: {
    phone: 'Could not copy. The phone is selected, press Ctrl+C',
    email: 'Could not copy. The email is selected, press Ctrl+C',
  },
  play: 'Play animation',
  pause: 'Pause animation',
};

const es: typeof en = {
  skip: 'Ir a los proyectos',
  headline: 'Frontend Developer con experiencia en diseño UX/UI',
  intro:
    'Diseño y desarrollo interfaces que simplifican el software complejo. Busco un puesto de frontend, disponible ya.',
  nav: 'Secciones de la página',
  projects: 'Proyectos',
  experience: 'Experiencia',
  about: 'Sobre mí',
  contact: 'Contacto',
  allProjects: 'Todos los proyectos',
  viewAll: 'Ver todos los proyectos',
  back: 'Volver',
  project: 'Proyecto',
  builtWith: 'Hecho con',
  link: 'Enlace',
  newTab: 'se abre en otra pestaña',
  technologies: 'Tecnologías',
  letter: 'Leer carta de recomendación (PDF)',
  cv: 'Ver CV (PDF)',
  cvFile: '/docs/CV_GerardBC_ES.pdf',
  profiles: 'Perfiles y CV',
  email: 'Correo',
  copy: 'copiar',
  copied: 'copiado',
  copyFailed: 'pulsa Ctrl+C',
  copyField: { phone: 'Copiar teléfono', email: 'Copiar correo' },
  copiedField: { phone: 'Teléfono copiado', email: 'Correo copiado' },
  failedField: {
    phone: 'No se ha podido copiar. El teléfono está seleccionado, pulsa Ctrl+C',
    email: 'No se ha podido copiar. El correo está seleccionado, pulsa Ctrl+C',
  },
  play: 'Reproducir animación',
  pause: 'Pausar animación',
};

const strings: Localized<typeof en> = { en, es };

export function useStrings() {
  return strings[useLang()];
}
