import { useEffect } from 'react';

const HOLD = 200; // ms que aguanta un bloque después de salir de él

/**
 * Decide qué bloque de la página es el protagonista y le pone data-active.
 * Un bloque es cualquier elemento con el atributo data-focus.
 *
 * - Con ratón: el que está debajo del puntero (o ninguno).
 * - Con teclado: el que contiene el elemento enfocado.
 * - En pantallas táctiles: el más cercano al centro de la pantalla.
 *
 * Con ratón o teclado añade además data-spotlight a <html>, y el CSS atenúa todo
 * lo que no es el bloque. Manda lo último que se haya usado.
 *
 * El resto lo hacen el CSS (index.css) y las casas (useHouseStrip).
 */
export function useFocusBlock() {
  useEffect(() => {
    let active: Element | null = null;
    let mouse: { x: number; y: number } | null = null;
    let lastPointer = '';
    let releaseTimer: number | undefined;

    const activate = (block: Element | null, spotlight: boolean) => {
      window.clearTimeout(releaseTimer);
      releaseTimer = undefined;
      document.documentElement.toggleAttribute(
        'data-spotlight',
        spotlight && block !== null
      );
      if (block === active) return;
      active?.removeAttribute('data-active');
      block?.setAttribute('data-active', '');
      active = block;
    };

    // Al salir de un bloque espera un poco: cruzar el hueco entre dos tarjetas
    // no debe encender y apagar toda la página
    const release = () => {
      releaseTimer ??= window.setTimeout(() => activate(null, false), HOLD);
    };

    const nearestToCenter = () => {
      const center = window.innerHeight * 0.45;
      let best: Element | null = null;
      let bestGap = Infinity;
      document.querySelectorAll('[data-focus]').forEach((block) => {
        const { top, bottom } = block.getBoundingClientRect();
        const gap = Math.max(top - center, center - bottom, 0);
        if (gap < bestGap) {
          best = block;
          bestGap = gap;
        }
      });
      return best;
    };

    const update = () => {
      if (mouse) {
        const block = document
          .elementFromPoint(mouse.x, mouse.y)
          ?.closest('[data-focus]');
        if (block) activate(block, true);
        else release();
        return;
      }
      const focused = document
        .querySelector(':focus-visible')
        ?.closest('[data-focus]');
      activate(focused ?? nearestToCenter(), Boolean(focused));
    };

    const onScroll = () => {
      // Mientras se sigue haciendo scroll, el último bloque se mantiene
      window.clearTimeout(releaseTimer);
      releaseTimer = undefined;
      update();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      // Al hacer scroll el navegador repite el evento con el ratón quieto
      const position = `${e.clientX},${e.clientY}`;
      if (position === lastPointer) return;
      lastPointer = position;
      mouse = { x: e.clientX, y: e.clientY };
      update();
    };
    const onPointerLeave = () => {
      mouse = null;
      update();
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!(e.target as Element).matches(':focus-visible')) return;
      mouse = null;
      update();
    };

    update();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    return () => {
      activate(null, false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('focusin', onFocusIn);
      document.documentElement.removeEventListener(
        'pointerleave',
        onPointerLeave
      );
    };
  }, []);
}
