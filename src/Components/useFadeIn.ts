import { useLayoutEffect } from 'react';

/**
 * Hace aparecer con un fundido los elementos con el atributo data-fade, la
 * primera vez que entran en pantalla. Los que entran a la vez van escalonados.
 * Con "reducir movimiento" solo cambia la opacidad, sin desplazamiento.
 */
export function useFadeIn() {
  useLayoutEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-fade]');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animations: Animation[] = [];

    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const item = entry.target as HTMLElement;
        observer.unobserve(item);
        item.style.opacity = '';
        animations.push(
          item.animate(
            [
              { opacity: 0, translate: still ? 'none' : '0 16px' },
              // Sin opacidad final: termina en la del CSS, que puede estar atenuada
              { translate: 'none' },
            ],
            {
              duration: 700,
              delay: Math.min(order++, 6) * 70,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'backwards',
            }
          )
        );
      }
    });

    // Se ocultan desde JS: si el script falla, el contenido se ve igual
    items.forEach((item) => {
      item.style.opacity = '0';
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      items.forEach((item) => (item.style.opacity = ''));
    };
  }, []);
}
