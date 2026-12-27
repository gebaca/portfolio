import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { getShift, PARALLAX } from './motion';
import type { HousePiece, StripSide } from './houses';

interface StripOptions {
  side?: StripSide;
  parallaxFactor?: number;
  shiftScale?: number;
  itemSelector?: string;
  duration?: number;
}

// Velocidad de scroll (px por frame a 60 fps) a partir de la cual la ola del
// puntero empieza a retirarse, y a partir de la cual desaparece del todo.
const CALM_SPEED_START = 10;
const CALM_SPEED_END = 40;

// ¿Puede el navegador animar por scroll en el hilo del compositor?
const supportsScrollTimeline = () =>
  typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

export function useParallaxStrip(
  containerRef: RefObject<HTMLDivElement | null>,
  columnRef: RefObject<HTMLDivElement | null>,
  pieces: HousePiece[],
  factor: number,
  options: StripOptions = {}
) {
  const {
    side = 'right',
    parallaxFactor = PARALLAX,
    shiftScale = side === 'left' ? 0.35 : 1,
    itemSelector = '[data-piece]',
    duration = 0.25,
  } = options;
  const dirSign = side === 'left' ? -1 : 1;
  const count = pieces.length;

  useGSAP(
    () => {
      const column = columnRef.current;
      if (!column || count === 0) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          fine: '(hover: hover) and (pointer: fine)',
        },
        (context) => {
          const { motion, fine } = context.conditions as {
            motion: boolean;
            fine: boolean;
          };
          if (!motion || !fine) return;

          const elements = gsap.utils.toArray<HTMLElement>(
            itemSelector,
            column
          );
          if (!elements.length) return;

          const nativeParallax = supportsScrollTimeline();

          const extraXs = elements.map((_, i) =>
            Math.round((pieces[i]?.shiftX ?? 0) * factor)
          );

          // Solo se escribe la y desde JS si el navegador no puede hacerlo por CSS
          const setColumnY = nativeParallax
            ? null
            : gsap.quickSetter(column, 'y', 'px');
          const quickXs = elements.map((el, i) =>
            gsap.quickTo(el, 'x', {
              duration: duration + (i % 6) * 0.03,
              ease: 'power3.out',
            })
          );

          let pointerY = Number.POSITIVE_INFINITY;

          let lastScroll = NaN;
          let lastPointer = NaN;
          let lastCalm = NaN;

          let prevScroll = window.scrollY;
          let calm = 1; // 1 = la ola actúa con normalidad, 0 = retirada por scroll rápido

          // Centros de las piezas respecto a la columna: se miden una sola vez
          // (y al cambiar el tamaño). offsetTop no depende de transforms ni del scroll.
          let centers: number[] = [];

          const measure = () => {
            centers = elements.map((el) => el.offsetTop + el.offsetHeight / 2);

            if (nativeParallax) {
              const maxScroll = Math.max(
                0,
                document.documentElement.scrollHeight - window.innerHeight
              );
              column.style.setProperty(
                '--parallax-distance',
                `${-maxScroll * parallaxFactor}px`
              );
            }
            lastScroll = NaN; // fuerza un render
          };

          if (nativeParallax) column.classList.add('house-parallax');
          measure();

          const resizeObserver = new ResizeObserver(measure);
          resizeObserver.observe(column);
          resizeObserver.observe(document.body);
          window.addEventListener('resize', measure, { passive: true });

          const render = () => {
            const scrollY = window.scrollY;
            const frames = gsap.ticker.deltaRatio(); // 1 = un frame a 60 fps

            // Calma: con scroll rápido, la ola del puntero se retira.
            const speed = Math.abs(scrollY - prevScroll) / frames;
            prevScroll = scrollY;
            const calmTarget =
              1 -
              gsap.utils.clamp(
                0,
                1,
                (speed - CALM_SPEED_START) / (CALM_SPEED_END - CALM_SPEED_START)
              );
            // Se retira rápido y vuelve despacio
            const k = calmTarget < calm ? 0.35 : 0.06;
            calm += (calmTarget - calm) * (1 - Math.pow(1 - k, frames));
            if (Math.abs(calm - calmTarget) < 0.002) calm = calmTarget;

            if (
              scrollY === lastScroll &&
              pointerY === lastPointer &&
              calm === lastCalm
            ) {
              return;
            }

            lastScroll = scrollY;
            lastPointer = pointerY;
            lastCalm = calm;

            // Escrituras
            const columnY = -scrollY * parallaxFactor;
            if (setColumnY) setColumnY(Math.round(columnY));

            for (let i = 0; i < elements.length; i++) {
              // Sin getBoundingClientRect: base medida + desplazamiento del parallax
              const pieceCenterY = centers[i] + columnY;

              const wave = getShift(pointerY, pieceCenterY) * shiftScale;
              const shift = wave * calm + extraXs[i];

              quickXs[i](shift * dirSign);
            }
          };

          const onPointerMove = (e: PointerEvent) => {
            pointerY = e.clientY;
          };
          const onLeave = () => {
            pointerY = Number.POSITIVE_INFINITY;
          };

          // prioritize: nuestro render lee antes de que los tweens de GSAP escriban
          gsap.ticker.add(render, false, true);
          window.addEventListener('pointermove', onPointerMove, {
            passive: true,
          });
          document.documentElement.addEventListener('pointerleave', onLeave);

          return () => {
            gsap.ticker.remove(render);
            resizeObserver.disconnect();
            window.removeEventListener('resize', measure);
            window.removeEventListener('pointermove', onPointerMove);
            document.documentElement.removeEventListener(
              'pointerleave',
              onLeave
            );
            column.classList.remove('house-parallax');
            column.style.removeProperty('--parallax-distance');
          };
        }
      );

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [
        count,
        pieces,
        factor,
        side,
        parallaxFactor,
        shiftScale,
        itemSelector,
        duration,
      ],
    }
  );
}
