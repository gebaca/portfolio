import type { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { getShift, PARALLAX, type HoverBand } from './motion';
import {
  getActiveFocusTarget,
  subscribeFocusTarget,
  type ActiveFocusTarget,
} from './houseFocus';
import { getActiveNavTarget, subscribePulse } from './houseNav';
import type { HousePiece, StripSide } from './houses';

export type StripVariant = 'full' | 'nav';

interface StripOptions {
  side?: StripSide;
  variant?: StripVariant;
  parallaxFactor?: number;
  shiftScale?: number;
  itemSelector?: string;
  duration?: number;
}

const PULSE_BOOST = 1.5;

// Velocidad de scroll (px por frame a 60 fps) a partir de la cual la ola del
// puntero empieza a retirarse, y a partir de la cual desaparece del todo.
const CALM_SPEED_START = 10;
const CALM_SPEED_END = 40;

// ¿Puede el navegador animar por scroll en el hilo del compositor?
const supportsScrollTimeline = () =>
  typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

function sameBand(a: HoverBand | null, b: HoverBand | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.top === b.top && a.bottom === b.bottom;
}

export function useParallaxStrip(
  containerRef: RefObject<HTMLDivElement | null>,
  columnRef: RefObject<HTMLDivElement | null>,
  pieces: HousePiece[],
  factor: number,
  options: StripOptions = {}
) {
  const {
    side = 'right',
    variant = 'full',
    parallaxFactor = PARALLAX,
    shiftScale = side === 'left' ? 0.35 : 1,
    itemSelector = '[data-piece]',
    duration = 0.25,
  } = options;
  const isFull = variant === 'full';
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

          const pulse = { amount: 0 };
          let pulseY = 0;
          let pulseTimeline: gsap.core.Timeline | null = null;

          let pointerY = Number.POSITIVE_INFINITY;
          let activeTarget: ActiveFocusTarget | null = isFull
            ? getActiveFocusTarget()
            : null;

          let lastScroll = NaN;
          let lastPointer = NaN;
          let lastTargetKey: string | null = null;
          let lastBand: HoverBand | null = null;
          let lastPulse = NaN;
          let lastCalm = NaN;

          let prevScroll = window.scrollY;
          let calm = 1; // 1 = la ola actúa con normalidad, 0 = retirada por scroll rápido

          // Centros de las piezas respecto a la columna: se miden una sola vez
          // (y al cambiar el tamaño). offsetTop no depende de transforms ni del scroll.
          let centers: number[] = [];
          let heights: number[] = [];

          const measure = () => {
            centers = elements.map((el) => el.offsetTop + el.offsetHeight / 2);
            heights = elements.map((el) => el.offsetHeight);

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

            // 1. Lecturas primero: la banda del objetivo activo
            const target = isFull ? activeTarget : getActiveNavTarget();
            const targetKey = target ? target.key : null;
            const rect = target ? target.getViewportRect() : null;
            const hoverBand: HoverBand | null = rect
              ? { top: rect.top, bottom: rect.bottom }
              : null;

            const effectivePointerY = isFull
              ? pointerY
              : hoverBand
                ? (hoverBand.top + hoverBand.bottom) / 2
                : Number.POSITIVE_INFINITY;

            // 2. Calma: con scroll rápido, la ola del puntero se retira.
            // La navegación no la usa, porque su banda no depende del scroll.
            const speed = Math.abs(scrollY - prevScroll) / frames;
            prevScroll = scrollY;
            const calmTarget = isFull
              ? 1 -
                gsap.utils.clamp(
                  0,
                  1,
                  (speed - CALM_SPEED_START) /
                    (CALM_SPEED_END - CALM_SPEED_START)
                )
              : 1;
            // Se retira rápido y vuelve despacio
            const k = calmTarget < calm ? 0.35 : 0.06;
            calm += (calmTarget - calm) * (1 - Math.pow(1 - k, frames));
            if (Math.abs(calm - calmTarget) < 0.002) calm = calmTarget;

            if (
              scrollY === lastScroll &&
              effectivePointerY === lastPointer &&
              targetKey === lastTargetKey &&
              sameBand(hoverBand, lastBand) &&
              pulse.amount === lastPulse &&
              calm === lastCalm
            ) {
              return;
            }

            lastScroll = scrollY;
            lastPointer = effectivePointerY;
            lastTargetKey = targetKey;
            lastBand = hoverBand;
            lastPulse = pulse.amount;
            lastCalm = calm;

            // 3. Escrituras
            const columnY = -scrollY * parallaxFactor;
            if (setColumnY) setColumnY(Math.round(columnY));

            for (let i = 0; i < elements.length; i++) {
              // Sin getBoundingClientRect: base medida + desplazamiento del parallax
              const pieceCenterY = centers[i] + columnY;

              const band: HoverBand | null =
                !isFull && hoverBand
                  ? {
                      top: hoverBand.top - heights[i] / 2,
                      bottom: hoverBand.bottom + heights[i] / 2,
                    }
                  : hoverBand;

              const wave =
                getShift(effectivePointerY, pieceCenterY, band) * shiftScale;
              let shift = (isFull ? wave * calm : wave) + extraXs[i];

              if (pulse.amount > 0) {
                shift +=
                  getShift(pulseY, pieceCenterY, null) *
                  shiftScale *
                  PULSE_BOOST *
                  pulse.amount;
              }

              quickXs[i](shift * dirSign);
            }
          };

          const unsubscribeFocus = isFull
            ? subscribeFocusTarget((target) => {
                activeTarget = target;
                lastTargetKey = null;
              })
            : () => {};

          const unsubscribePulse = isFull
            ? () => {}
            : subscribePulse((y) => {
                pulseY = y;
                pulseTimeline?.kill();
                pulseTimeline = gsap
                  .timeline()
                  .to(pulse, { amount: 1, duration: 0.18, ease: 'power2.out' })
                  .to(pulse, {
                    amount: 0,
                    duration: 0.7,
                    ease: 'power3.inOut',
                  });
              });

          const onPointerMove = (e: PointerEvent) => {
            pointerY = e.clientY;
          };
          const onLeave = () => {
            pointerY = Number.POSITIVE_INFINITY;
          };

          // prioritize: nuestro render lee antes de que los tweens de GSAP escriban
          gsap.ticker.add(render, false, true);
          if (isFull) {
            window.addEventListener('pointermove', onPointerMove, {
              passive: true,
            });
            document.documentElement.addEventListener('pointerleave', onLeave);
          }

          return () => {
            unsubscribeFocus();
            unsubscribePulse();
            pulseTimeline?.kill();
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
        variant,
        parallaxFactor,
        shiftScale,
        itemSelector,
        duration,
      ],
    }
  );
}
