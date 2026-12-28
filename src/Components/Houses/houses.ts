export interface HousePiece {
  id: number;
  image: string; // la casa, con las ventanas apagadas
  light: string; // solo la luz de las ventanas: se pone encima
  height: number; // alto real del archivo, en px
  offsetY?: number; // opcional: desplazamiento vertical en px a 1440 (negativo = más arriba)
}

export type StripSide = 'left' | 'right';

export const IMAGE_WIDTH = 340; // todos los archivos miden lo mismo de ancho
export const BASE_SCALE = 0.5;
export const PEEK_PX = 125; // cuánto asoma cada casa en reposo, como máximo (px a 1440)
export const VERTICAL_OVERLAP_PX = 6;

// Cada tira se repite para que siga habiendo casas al final de una página larga
const CYCLES = 3;

export function getViewportFactor(viewportWidth: number): number {
  return Math.min(1.15, Math.max(0.7, viewportWidth / 1440));
}

const HOUSES: Record<StripSide, { height: number; offsetY?: number }[]> = {
  right: [
    { height: 334 },
    { height: 147 },
    { height: 134 },
    { height: 537, offsetY: -40 },
    { height: 119 },
    { height: 224 },
    { height: 213 },
  ],
  left: [
    { height: 339 },
    { height: 115 },
    { height: 176 },
    { height: 326, offsetY: -10 },
    { height: 220 },
    { height: 238 },
    { height: 262 },
    { height: 263 },
  ],
};

export function buildPieces(side: StripSide): HousePiece[] {
  const folder = `/casas/noche/${side === 'left' ? 'izquierda' : 'derecha'}`;
  const cycle = HOUSES[side].map((house, index) => ({
    ...house,
    image: `${folder}/h${index + 1}.webp`,
    light: `${folder}/h${index + 1}-luz.webp`,
  }));

  return Array.from({ length: CYCLES }, () => cycle)
    .flat()
    .map((house, id) => ({ id, ...house }));
}
