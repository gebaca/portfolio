import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { MAX_SHIFT, PARALLAX, stateForBlock, stateForPointer } from './motion';
import type { StripSide } from './houses';

gsap.registerPlugin(useGSAP);

// ¿Puede el navegador mover la tira con el scroll sin ayuda de JavaScript?
const supportsScrollTimeline = () =>
  typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

/**
 * Mueve una tira de casas: parallax con el scroll, casas que salen hacia el
 * bloque en foco (o hacia el ratón) y ventanas que se encienden.
 * Con "reducir movimiento" las casas no se mueven, pero la luz sigue funcionando.
 */
export function useHouseStrip(
  columnRef: RefObject<HTMLDivElement | null>,
  side: StripSide,
  layoutKey: string // cambia cuando cambia el tamaño de las casas
) {
  useGSAP(
    () => {
      const column = columnRef.current;
      if (!column) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          still: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const motion = Boolean(context.conditions?.motion);
          const houses = gsap.utils.toArray<HTMLElement>('[data-house]', column);
          const towardsCenter = side === 'left' ? 1 : -1;
          const nativeParallax = motion && supportsScrollTimeline();

          const moveX = houses.map((house, i) =>
            gsap.quickTo(house, 'x', {
              duration: 0.45 + (i % 4) * 0.04,
              ease: 'power3.out',
            })
          );
          const setColumnY = gsap.quickSetter(column, 'y', 'px');

          let pointerY = Number.POSITIVE_INFINITY;
          let bands: { top: number; bottom: number }[] = [];
          let rate = 0; // fracción del scroll a la que se mueve la tira

          // Se mide una vez y al cambiar el tamaño, no en cada fotograma
          const measure = () => {
            bands = houses.map((house) => ({
              top: house.offsetTop,
              bottom: house.offsetTop + house.offsetHeight,
            }));
            const maxScroll = Math.max(
              0,
              document.documentElement.scrollHeight - window.innerHeight
            );
            // La tira no se repite: solo sube lo que le sobra por debajo de la
            // ventana, para que al final de la página siga ahí
            const spare = Math.max(0, column.offsetHeight - window.innerHeight);
            rate = maxScroll ? Math.min(PARALLAX, spare / maxScroll) : 0;
            if (nativeParallax) {
              column.style.setProperty(
                '--parallax-distance',
                `${-maxScroll * rate}px`
              );
            }
          };

          let last = '';
          const render = () => {
            const block = document
              .querySelector('[data-focus][data-active]')
              ?.getBoundingClientRect();
            const columnY = motion ? -window.scrollY * rate : 0;

            // Si no ha cambiado nada, no hay nada que hacer
            const now = [columnY, pointerY, block?.top, block?.bottom].join();
            if (now === last) return;
            last = now;

            if (motion && !nativeParallax) setColumnY(columnY);

            houses.forEach((house, i) => {
              const band = {
                top: bands[i].top + columnY,
                bottom: bands[i].bottom + columnY,
              };
              const state = block
                ? stateForBlock(band, block)
                : stateForPointer(band, pointerY);

              house.toggleAttribute('data-lit', state.lit);
              if (motion) moveX[i](state.shift * MAX_SHIFT * towardsCenter);
            });
          };

          const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType !== 'touch') pointerY = e.clientY;
          };
          const onPointerLeave = () => {
            pointerY = Number.POSITIVE_INFINITY;
          };

          if (nativeParallax) column.classList.add('house-parallax');
          measure();

          const resizeObserver = new ResizeObserver(() => {
            measure();
            last = '';
          });
          resizeObserver.observe(column);
          resizeObserver.observe(document.body);
          gsap.ticker.add(render);
          window.addEventListener('pointermove', onPointerMove, {
            passive: true,
          });
          document.documentElement.addEventListener(
            'pointerleave',
            onPointerLeave
          );

          return () => {
            gsap.ticker.remove(render);
            resizeObserver.disconnect();
            window.removeEventListener('pointermove', onPointerMove);
            document.documentElement.removeEventListener(
              'pointerleave',
              onPointerLeave
            );
            column.classList.remove('house-parallax');
            column.style.removeProperty('--parallax-distance');
          };
        }
      );
    },
    { scope: columnRef, dependencies: [side, layoutKey], revertOnUpdate: true }
  );
}
