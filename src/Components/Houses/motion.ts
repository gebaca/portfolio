export const MAX_SHIFT = 22; // cuánto sale una casa hacia el centro (px)
export const RADIUS = 240; // alcance del ratón, en vertical (px)
export const PARALLAX = 0.2; // las tiras se mueven al 20 % de la velocidad del scroll

function smooth(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/** Lo que hace una casa en un momento dado. */
export interface HouseState {
  shift: number; // de 0 (en reposo) a 1 (fuera del todo)
  lit: boolean; // ventanas encendidas
}

interface Band {
  top: number;
  bottom: number;
}

/** Hay un bloque en foco: responden las casas que quedan a su altura. */
export function stateForBlock(house: Band, block: Band): HouseState {
  // Distancia vertical entre la casa y el bloque: 0 si se solapan
  const gap = Math.max(block.top - house.bottom, house.top - block.bottom, 0);
  // Con las casas que solo rozan el bloque no basta: tienen que entrar un poco
  const overlap =
    Math.min(house.bottom, block.bottom) - Math.max(house.top, block.top);
  return { shift: smooth(1 - gap / 60), lit: overlap > 30 };
}

/** No hay bloque en foco: responden las casas cercanas al ratón. */
export function stateForPointer(house: Band, pointerY: number): HouseState {
  const middle = (house.top + house.bottom) / 2;
  const near = smooth(1 - Math.abs(middle - pointerY) / RADIUS);
  return { shift: near * 0.8, lit: near > 0.35 };
}
