import HouseBand from '../Houses/HouseBand';
import { useFocusBlock } from '../Houses/useFocusBlock';
import { ContactLinks, NavList } from '../Sections/NavSection';
import About from '../Sections/About';
import Experience from '../Sections/Experience';
import Projects from '../Sections/Projects';
import { useFadeIn } from '../useFadeIn';

export default function Home() {
  useFocusBlock();
  useFadeIn();

  return (
    <div className='min-h-screen'>
      <a
        href='#projects'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-bg focus:px-4 focus:py-2 focus:outline-2 focus:outline-highlight'
      >
        Skip to projects
      </a>
      <HouseBand />
      <div className='page-width py-11 lg:flex lg:justify-between lg:gap-12 lg:py-0'>
        {/* Columna izquierda fija */}
        <header className='lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-20 short:py-8'>
          <div>
            <h1 data-fade>Gerard Bataller Canet</h1>
            <p data-fade className='mt-3.5 text-xl leading-snug font-medium xl:text-[21px]'>
              Frontend Developer with UX/UI design experience
            </p>
            <p data-fade className='mt-3.5 max-w-[510px] xl:text-[15px] min-[87.5rem]:text-[17px]'>
              I design and build interfaces that make complex software easy to
              understand. Looking for a frontend role, available now.
            </p>

            <div data-fade>
              <NavList />
            </div>
          </div>

          <div data-fade className='mt-6 lg:mt-8 short:mt-4'>
            <ContactLinks compact />
          </div>
        </header>

        {/* Columna derecha con scroll */}
        <main className='space-y-16 pt-12 md:space-y-24 lg:w-[54%] lg:space-y-30 lg:py-22'>
          <div>
            <Projects />
          </div>
          <div>
            <Experience />
          </div>
          <div>
            <About />
          </div>
          {/* En móvil la cabecera no acompaña al scroll: el contacto se repite al final */}
          <section data-fade aria-labelledby='contact-title' className='lg:hidden'>
            <h2 id='contact-title' className='mb-4'>
              Contact
            </h2>
            <ContactLinks />
          </section>
        </main>
      </div>
    </div>
  );
}
