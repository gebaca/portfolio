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

const TOP_PADDING = 48; // el pt-12 de la columna
const FILL = 1.12; // la tira mide algo más que la ventana, para el parallax
const MAX_FACTOR = 2; // a partir de aquí las imágenes se verían borrosas

/** Tamaño según el ancho, pero siempre bastante para llegar al pie de la ventana. */
export function getViewportFactor(
  viewportWidth: number,
  viewportHeight: number
): number {
  const byWidth = Math.min(1.15, Math.max(0.7, viewportWidth / 1440));
  const byHeight = Math.max(
    ...Object.values(HOUSES).map((houses) => {
      const scaled = houses.reduce(
        (sum, house) => sum + house.height * BASE_SCALE + (house.offsetY ?? 0),
        0
      );
      const overlaps = (houses.length - 1) * VERTICAL_OVERLAP_PX;
      return (viewportHeight * FILL - TOP_PADDING + overlaps) / scaled;
    })
  );
  return Math.min(MAX_FACTOR, Math.max(byWidth, byHeight));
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
  // Cada casa sale una sola vez: la tira no se repite
  return HOUSES[side].map((house, id) => ({
    ...house,
    id,
    image: `${folder}/h${id + 1}.webp`,
    light: `${folder}/h${id + 1}-luz.webp`,
  }));
}
