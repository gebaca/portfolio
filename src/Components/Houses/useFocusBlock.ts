import { useEffect } from 'react';

/**
 * Decide qué bloque de la página es el protagonista y le pone data-active.
 * Un bloque es cualquier elemento con el atributo data-focus.
 *
 * - Con ratón: el que está debajo del puntero (o ninguno).
 * - Con teclado: el que contiene el elemento enfocado.
 * - En pantallas táctiles: el más cercano al centro de la pantalla.
 *
 * El resto lo hacen el CSS (index.css) y las casas (useHouseStrip).
 */
export function useFocusBlock() {
  useEffect(() => {
    let active: Element | null = null;
    let mouse: { x: number; y: number } | null = null;

    const activate = (block: Element | null) => {
      if (block === active) return;
      active?.removeAttribute('data-active');
      block?.setAttribute('data-active', '');
      active = block;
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
      activate(
        mouse
          ? (document
              .elementFromPoint(mouse.x, mouse.y)
              ?.closest('[data-focus]') ?? null)
          : nearestToCenter()
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mouse = { x: e.clientX, y: e.clientY };
      update();
    };
    const onPointerLeave = () => {
      mouse = null;
      update();
    };
    const onFocusIn = (e: FocusEvent) => {
      const block = (e.target as Element).closest('[data-focus]');
      if (block) activate(block);
    };

    update();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    return () => {
      activate(null);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', update);
      document.removeEventListener('focusin', onFocusIn);
      document.documentElement.removeEventListener(
        'pointerleave',
        onPointerLeave
      );
    };
  }, []);
}
