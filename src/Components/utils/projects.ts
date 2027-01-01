import type { Localized } from './i18n';

export type LinkKind = 'live' | 'case-study' | 'paper';

export interface ProjectLink {
  kind: LinkKind;
  href: string | Localized; // Localized si cada idioma tiene su página
}

// Texto visible de cada tipo de enlace
export const linkLabels: Record<LinkKind, Localized> = {
  live: { en: 'Live project', es: 'Proyecto en vivo' },
  'case-study': { en: 'Case study', es: 'Caso de estudio' },
  paper: { en: 'Paper', es: 'Artículo' },
};

interface BaseMedia {
  width: number;
  height: number;
  alt: Localized;
  note?: Partial<Localized>; // aclaración visible junto a las tecnologías
}

/** Animación de un proyecto, con su imagen fija. */
export interface VideoMedia extends BaseMedia {
  kind: 'video';
  video: string;
  poster: string; // se ve hasta que arranca el vídeo
  mobileFocus?: string; // object-position: qué parte se ve en el recorte de móvil
}

/** Imagen fija, una por idioma. Se ve entera también en móvil. */
export interface ImageMedia extends BaseMedia {
  kind: 'image';
  image: Localized;
}

export type ProjectMedia = VideoMedia | ImageMedia;

/** Proyecto destacado: tarjeta con un vídeo o una imagen y un enlace. */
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
      kind: 'video',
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
    title: 'Football B2B',
    subtitle: {
      en: '“Dani should be there”',
      es: '«Dani tendría que estar ahí»',
    },
    description: {
      en: 'A parent’s phone says their child is absent from training. The parent expected them to be there. I designed a football academy app for the moment a record and a person disagree.',
      es: 'El móvil de una familia dice que Dani no está en el entrenamiento. La familia contaba con que sí. Diseñé una app para academias de fútbol pensada para el momento en que un registro y una persona no coinciden.',
    },
    results: {
      en: 'A working front-end demo of attendance and parent messages, with made-up data. Not yet tested with coaches or parents.',
      es: 'Una demo funcional del frontend con la asistencia y los mensajes a las familias, con datos inventados. Aún no la han probado entrenadores ni familias.',
    },
    media: {
      kind: 'image',
      image: {
        en: '/proyectos/footballB2B/dani-en.png',
        es: '/proyectos/footballB2B/dani-es.png',
      },
      width: 1200,
      height: 630,
      alt: {
        en: '“Dani should be there”, beside a parent’s phone and a coach’s phone',
        es: '«Dani tendría que estar ahí», junto al móvil de la familia y el del entrenador',
      },
      note: { es: 'Capturas en inglés' },
    },
    link: {
      kind: 'case-study',
      href: {
        en: 'https://futbol-tau-blue.vercel.app/case-study/',
        es: 'https://futbol-tau-blue.vercel.app/case-study/es/',
      },
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 3,
    title: 'Horizon',
    subtitle: {
      en: 'Private banking on one timeline',
      es: 'Banca privada en una línea temporal',
    },
    description: {
      en: 'In a client meeting, a private banker has to explain how the portfolio got here and where it could go. I designed Horizon around one timeline: drag it from three years ago to five years ahead, and every figure follows.',
      es: 'En una reunión, un banquero privado tiene que explicar cómo ha llegado la cartera hasta aquí y hacia dónde puede ir. Diseñé Horizon en torno a una sola línea temporal: al arrastrarla, desde hace tres años hasta dentro de cinco, todas las cifras cambian con ella.',
    },
    results: {
      en: 'A working concept demo with fictional clients and figures. Future values are simulated and shown as a range, not a promise.',
      es: 'Una demo conceptual funcional, con clientes y cifras ficticios. Los valores futuros son simulados y se muestran como un rango, no como una promesa.',
    },
    media: {
      kind: 'image',
      image: {
        en: '/proyectos/Wealthwatcher/horizon.png',
        es: '/proyectos/Wealthwatcher/horizon.png',
      },
      width: 2366,
      height: 1242,
      alt: {
        en: 'Horizon: a client’s total wealth above a timeline with its history, today and a projected range',
        es: 'Horizon: el patrimonio de un cliente sobre una línea temporal con su historia, el día de hoy y un rango de proyección',
      },
      note: { en: 'Interface in Spanish' },
    },
    link: {
      kind: 'live',
      href: 'https://horizon-wealth-dashboard.vercel.app/',
    },
    stack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS'],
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
