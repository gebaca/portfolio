import { Fragment } from 'react';

// Color de cada herramienta, aclarado cuando hace falta para leerse sobre el azul noche.
// Lo que no está aquí (p. ej. "UX/UI Design") se queda con el color del texto.
const TOOL_COLORS: Record<string, string> = {
  react: '#61dafb',
  typescript: '#6ea8ee',
  javascript: '#f7df1e',
  gsap: '#8fe01e',
  'tailwind css': '#2dd4bf',
  figma: '#ff8a65',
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
          <span className='font-semibold whitespace-nowrap' style={{ color }}>
            {item}
          </span>
        ) : (
          item
        )}
      </Fragment>
    );
  });
}
