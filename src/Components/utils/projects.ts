import type { Localized } from './i18n';

export type LinkKind = 'live' | 'case-study' | 'paper';

export interface ProjectLink {
  kind: LinkKind;
  href: string;
}

// Texto visible de cada tipo de enlace
export const linkLabels: Record<LinkKind, Localized> = {
  live: { en: 'Live project', es: 'Proyecto en vivo' },
  'case-study': { en: 'Case study', es: 'Caso de estudio' },
  paper: { en: 'Paper', es: 'Artículo' },
};

/** Animación de un proyecto, con su imagen fija. */
export interface ProjectMedia {
  video: string;
  poster: string; // se ve hasta que arranca el vídeo
  width: number;
  height: number;
  alt: Localized;
  note?: Partial<Localized>; // aclaración visible junto a las tecnologías
  mobileFocus?: string; // object-position: qué parte se ve en el recorte de móvil
}

/** Proyecto destacado: tarjeta con un vídeo y un enlace. */
export interface ShowcaseProject {
  id: number;
  title: string;
  subtitle?: Localized;
  description: Localized;
  results?: Localized;
  media: ProjectMedia;
  link: ProjectLink;
  stack?: string[];
}

/** Proyecto archivado: una fila de la tabla de /archive. */
export interface ArchivedProject {
  id: number;
  title: string;
  stack: string[];
  url?: string;
}

// ─── Showcase ────────────────────────────────────────────────────────────────

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 1,
    title: 'Threaded',
    subtitle: {
      en: 'Animation for communication',
      es: 'Animación para comunicar',
    },
    description: {
      en: 'Permission changes in complex software are easy to miss. I designed Threaded, a prototype that communicates them through motion and visual cues.',
      es: 'En el software complejo es fácil pasar por alto un cambio de permisos. Diseñé Threaded, un prototipo que los comunica con movimiento y señales visuales.',
    },
    results: {
      en: 'What I learned: animation helps both new and existing users adapt to software. In an early test, 9 of 9 participants noticed the change with Threaded, and 8 of 9 without it.',
      es: 'Lo que aprendí: la animación ayuda tanto a usuarios nuevos como habituales a adaptarse al software. En una primera prueba, 9 de 9 participantes notaron el cambio con Threaded, y 8 de 9 sin él.',
    },
    media: {
      video: '/proyectos/threaded/threaded.mp4',
      poster: '/proyectos/threaded/poster.png',
      width: 1052,
      height: 398,
      alt: {
        en: 'Threaded prototype: a permission change communicated through motion and visual cues',
        es: 'Prototipo de Threaded: un cambio de permisos comunicado con movimiento y señales visuales',
      },
      mobileFocus: '0% 50%',
    },
    link: {
      kind: 'paper',
      href: 'https://animation-as-comunication.vercel.app/',
    },
  },
  {
    id: 2,
    title: 'Wealth Watcher',
    description: {
      en: 'A B2B wealth management dashboard, from case study to working prototype.',
      es: 'Un panel B2B de gestión de patrimonios, del caso de estudio al prototipo funcional.',
    },
    media: {
      video: '/proyectos/Wealthwatcher/wealthwatcher.mp4',
      poster: '/proyectos/Wealthwatcher/poster.png',
      width: 1280,
      height: 594,
      alt: {
        en: 'Wealth Watcher dashboard: portfolio totals, performance chart and asset distribution',
        es: 'Panel de Wealth Watcher: totales de la cartera, gráfico de rendimiento y distribución de activos',
      },
      note: { en: 'Interface in Spanish' },
      mobileFocus: '22% 50%',
    },
    link: {
      kind: 'live',
      href: 'https://horizon-wealth-dashboard.vercel.app/',
    },
    stack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS'],
  },
  {
    id: 3,
    title: 'Football B2B',
    description: {
      en: 'Football academies, especially small ones, have little software that helps coaches on the pitch. I designed a tool to prepare sessions, run them and communicate with parents. It adapts to any screen, above all the smallest.',
      es: 'Las escuelas de fútbol, sobre todo las pequeñas, tienen poco software que ayude a los entrenadores en el campo. Diseñé una herramienta para preparar las sesiones, dirigirlas y comunicarse con los padres. Se adapta a cualquier pantalla, sobre todo a las más pequeñas.',
    },
    media: {
      video: '/proyectos/footballB2B/football.mp4',
      poster: '/proyectos/footballB2B/poster.png',
      width: 678,
      height: 480,
      alt: {
        en: 'Football B2B: player cards changing availability status',
        es: 'Football B2B: fichas de jugadores que cambian de estado',
      },
      note: { en: 'Interface in Spanish' },
      mobileFocus: '50% 50%',
    },
    link: {
      kind: 'case-study',
      href: 'https://app.notion.com/p/SaaS-Football-Academy-3608d03cc89680f3a004ebd86ba23143',
    },
    stack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS', 'Figma'],
  },
];

// ─── Archived ────────────────────────────────────────────────────────────────

const EXPERIMENTS_URL = 'https://experiments-tan.vercel.app/experiment';
const EXPERIMENT_STACK = ['React', 'GSAP', 'TypeScript'];

export const archivedProjects: ArchivedProject[] = [
  {
    id: 4,
    title: 'ING Redesign',
    stack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    url: 'https://ing-landing-gerard.vercel.app/',
  },
  {
    id: 5,
    title: 'Hyrulepedia',
    stack: ['React', 'GSAP', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    url: 'https://hyrulepedia.web.app/login',
  },
  {
    id: 19,
    title: 'gerardbataller.com(v2)',
    stack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS', 'Figma'],
    url: 'https://gerard-bataller.vercel.app/',
  },
  {
    id: 6,
    title: 'NEVER LATE',
    stack: ['Unity', 'C#', '3D MAX'],
    url: 'https://potasiogames.itch.io/never-late',
  },
  {
    id: 7,
    title: 'AVENTURA POR VALENCIA',
    stack: ['C#', 'Unity', 'JavaScript'],
    url: 'https://ficiv.org/minijuego/',
  },
  {
    id: 8,
    title: 'Parallax Depth',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/01-depth-color`,
  },
  {
    id: 9,
    title: 'Panel Selector',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/02-panel-selector`,
  },
  {
    id: 10,
    title: 'SVG Draw',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/03-svg-draw`,
  },
  {
    id: 11,
    title: 'Brush Trail',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/04-brush-trail`,
  },
  {
    id: 12,
    title: 'Player Badge',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/05-player-status`,
  },
  {
    id: 13,
    title: 'Timing Panel',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/06-timing-panel`,
  },
  {
    id: 14,
    title: 'Double Stroke',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/07-double-stroke`,
  },
  {
    id: 15,
    title: 'Scroll Parallax',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/08-scroll-parallax`,
  },
  {
    id: 16,
    title: 'Expressive Table',
    stack: EXPERIMENT_STACK,
    url: `${EXPERIMENTS_URL}/10-expressive-table`,
  },
  {
    id: 17,
    title: 'Ray Marching Videogame',
    stack: ['Unity', 'C#', 'C++', 'HLSL'],
    url: 'https://gebaca.itch.io/ciclico',
  },
  {
    id: 18,
    title: 'component animation trilogy',
    stack: ['typescript', 'GSAP', 'FramerMotion'],
    url: 'https://app.notion.com/p/component-animation-trilogy-3778d03cc89680dea806d56069e2376b',
  },
];
