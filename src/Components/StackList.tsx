import { Fragment } from 'react';
import type { CSSProperties } from 'react';

// Color de cada herramienta, aclarado cuando hace falta para leerse sobre el azul noche.
// Solo se ve en el bloque activo (.tool en index.css). Lo que no está aquí (p. ej. "UX/UI Design") se queda con el color del texto.
const TOOL_COLORS: Record<string, string> = {
  react: '#61dafb',
  typescript: '#6ea8ee',
  javascript: '#f7df1e',
  gsap: '#8fe01e',
  'tailwind css': '#2dd4bf',
  figma: '#ff8a65',
  python: '#ffd43b',
  fastapi: '#2dd4a7',
  firebase: '#ffb02e',
  'c#': '#c79bf2',
  'c++': '#8fb4ff',
  hlsl: '#f29bd0',
  unity: '#ffffff',
  '3d max': '#4fd1c5',
  framermotion: '#ff7ab8',
};

export default function StackList({ items }: { items: string[] }) {
  return items.map((item, index) => {
    const color = TOOL_COLORS[item.toLowerCase()];

    return (
      <Fragment key={item}>
        {index > 0 && ', '}
        {color ? (
          <span
            className='tool font-medium whitespace-nowrap'
            style={{ '--tool': color } as CSSProperties}
          >
            {item}
          </span>
        ) : (
          item
        )}
      </Fragment>
    );
  });
}
