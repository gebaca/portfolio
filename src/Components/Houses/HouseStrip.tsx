import { useEffect, useMemo, useRef, useState } from 'react';
import { useHouseStrip } from './useHouseStrip';
import { MAX_SHIFT } from './motion';
import {
  BASE_SCALE,
  IMAGE_WIDTH,
  PEEK_PX,
  VERTICAL_OVERLAP_PX,
  buildPieces,
  getViewportFactor,
} from './houses';
import type { StripSide } from './houses';

// Hueco entre el borde de la ventana y el texto. Tiene que coincidir con
// la clase .page-width de index.css
const CONTENT_MAX_WIDTH = 1184;
const MIN_GUTTER = 128;
const TEXT_CLEARANCE = 6;

function getGutter(viewportWidth: number): number {
  return Math.max(MIN_GUTTER, (viewportWidth - CONTENT_MAX_WIDTH) / 2);
}

export default function HouseStrip({ side }: { side: StripSide }) {
  const isLeft = side === 'left';
  const columnRef = useRef<HTMLDivElement | null>(null);
  // clientWidth no cuenta la barra de scroll
  const [viewportWidth, setViewportWidth] = useState(
    () => document.documentElement.clientWidth
  );
  const [viewportHeight, setViewportHeight] = useState(
    () => window.innerHeight
  );

  useEffect(() => {
    const update = () => {
      setViewportWidth(document.documentElement.clientWidth);
      setViewportHeight(window.innerHeight);
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const pieces = useMemo(() => buildPieces(side), [side]);
  const factor = getViewportFactor(viewportWidth, viewportHeight);
  const scale = BASE_SCALE * factor;
  const width = Math.round(IMAGE_WIDTH * scale);
  // Incluso cuando sale del todo, una casa no llega a tocar el texto
  const peek = Math.min(
    Math.round(PEEK_PX * factor),
    getGutter(viewportWidth) - TEXT_CLEARANCE - MAX_SHIFT
  );
  const hidden = -(width - peek);

  useHouseStrip(columnRef, side, `${width}-${peek}`);

  return (
    <div
      aria-hidden='true'
      className={`pointer-events-none fixed inset-y-0 z-0 select-none ${
        isLeft ? 'left-0' : 'right-0'
      }`}
    >
      <div ref={columnRef} className='relative flex flex-col pt-12'>
        {pieces.map((piece) => (
          <div
            key={piece.id}
            data-house
            className='house relative flex-none'
            style={{
              width,
              height: Math.round(piece.height * scale),
              marginTop:
                (piece.id > 0 ? -VERTICAL_OVERLAP_PX : 0) +
                Math.round((piece.offsetY ?? 0) * factor),
              [isLeft ? 'marginLeft' : 'marginRight']: hidden,
            }}
          >
            <img src={piece.image} alt='' draggable={false} />
            <img src={piece.light} alt='' draggable={false} className='light' />
          </div>
        ))}
      </div>
    </div>
  );
}
