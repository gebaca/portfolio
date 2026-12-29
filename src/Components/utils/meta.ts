// Datos de cada página para <head>. Los usan la web (Layout.tsx) y la
// compilación (vite.config.ts), que genera un index.html por dirección.
export type Lang = 'en' | 'es';

export const SITE_URL = 'https://www.gerardbataller.com';

export interface PageMeta {
  path: string;
  lang: Lang;
  alternate: string; // la misma página en el otro idioma
  title: string;
  description: string;
}

const DESCRIPTION: Record<Lang, string> = {
  en: 'I design and build interfaces that make complex software easy to understand.',
  es: 'Diseño y desarrollo interfaces que simplifican el software complejo.',
};

export const pages: PageMeta[] = [
  {
    path: '/',
    lang: 'en',
    alternate: '/es',
    title: 'Gerard Bataller Canet | Frontend Developer',
    description: DESCRIPTION.en,
  },
  {
    path: '/es',
    lang: 'es',
    alternate: '/',
    title: 'Gerard Bataller Canet | Frontend Developer',
    description: DESCRIPTION.es,
  },
  {
    path: '/archive',
    lang: 'en',
    alternate: '/es/archive',
    title: 'All projects | Gerard Bataller Canet',
    description: DESCRIPTION.en,
  },
  {
    path: '/es/archive',
    lang: 'es',
    alternate: '/archive',
    title: 'Todos los proyectos | Gerard Bataller Canet',
    description: DESCRIPTION.es,
  },
];
