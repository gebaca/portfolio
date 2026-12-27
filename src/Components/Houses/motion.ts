export const MAX_SHIFT = 40; // desplazamiento normal de la ola con el puntero (px)
export const RADIUS = 220;
export const PARALLAX = 0.2;

/** Desplazamiento en X (negativo = hacia la izquierda / centro). */
export function getShift(
  pointerY: number,
  pieceCenterY: number,
  maxShift: number = MAX_SHIFT,
  radius: number = RADIUS
): number {
  let shift = 0;

  const diff = Math.abs(pointerY - pieceCenterY);
  if (diff < radius) {
    const t = 1 - diff / radius;
    const weight = t * t * (3 - 2 * t);
    shift -= Math.abs(maxShift) * weight;
  }

  return shift;
}

export function piecesNeeded(
  docHeight: number,
  viewportHeight: number,
  pieceHeight: number,
  factor: number = PARALLAX
): number {
  const scrollable = Math.max(0, docHeight - viewportHeight);
  return Math.ceil((viewportHeight + scrollable * factor) / pieceHeight) + 1;
}
