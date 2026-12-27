import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ContactLinks, NavList } from '../Sections/NavSection';
import About from '../Sections/About';
import Experience from '../Sections/Experience';
import Works from '../Sections/Works';

gsap.registerPlugin(useGSAP);

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Solo anima si el usuario no ha pedido reducir el movimiento
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Entrada corta: todo visible en menos de 0,6 s
        gsap.from('[data-intro]', {
          autoAlpha: 0,
          y: 12,
          duration: 0.35,
          stagger: 0.035,
          ease: 'power3.out',
        });
      });
    },
    { scope: root } // limita los selectores a este componente
  );

  return (
    <div
      ref={root}
      className='mx-auto min-h-screen max-w-7xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0'
    >
      <a
        href='#works'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-bg focus:px-4 focus:py-2 focus:outline-2 focus:outline-highlight'
      >
        Skip to projects
      </a>
      <div className='lg:flex lg:justify-between lg:gap-4'>
        {/* Columna izquierda fija */}
        <header className='lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24'>
          <div>
            <h1 data-intro='title'>Gerard Bataller Canet</h1>
            <h2 data-intro='subtitle' className='mt-3'>
              Frontend Developer with UX/UI design experience
            </h2>
            <p data-intro='text' className='mt-4 max-w-xs'>
              I design and build interfaces that make complex software easy to
              understand. Looking for a frontend role, available now.
            </p>

            <div data-intro='nav'>
              <NavList />
            </div>
          </div>

          <div data-intro='social' className='mt-8'>
            <ContactLinks />
          </div>
        </header>

        {/* Columna derecha con scroll */}
        <main className='space-y-16 pt-24 md:space-y-24 lg:w-[52%] lg:space-y-36 lg:py-24'>
          <div data-intro='section'>
            <Works />
          </div>
          <div data-intro='section'>
            <Experience />
          </div>
          <div data-intro='section'>
            <About />
          </div>
        </main>
      </div>
    </div>
  );
}
