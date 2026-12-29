import type { ReactNode } from 'react';
import { useLang, useStrings } from '../utils/i18n';
import type { Localized } from '../utils/i18n';

const paragraphs: Localized<ReactNode> = {
  en: (
    <>
      <p>
        When I encounter something I don&apos;t understand, I investigate it
        rather than work around it. I read documentation, explore different
        approaches and build <strong>small experiments</strong> to understand
        how things behave before committing to a solution. I also{' '}
        <strong>document the reasoning</strong> behind my decisions, so they can
        be understood, discussed and revisited later.
      </p>
      <p>
        I&apos;m particularly drawn to the evolution of digital products,
        especially how <strong>animation and visual communication</strong> can
        make complex software easier to understand. I&apos;m looking for a team
        where I can work closely with both design and engineering and contribute
        to real products.
      </p>
    </>
  ),
  es: (
    <>
      <p>
        Cuando encuentro algo que no entiendo, lo investigo en lugar de
        esquivarlo. Leo documentación, exploro distintos enfoques y hago{' '}
        <strong>pequeños experimentos</strong> para entender cómo se comportan
        las cosas antes de elegir una solución. También{' '}
        <strong>documento el razonamiento</strong> de mis decisiones, para que
        se puedan entender, debatir y revisar más adelante.
      </p>
      <p>
        Me atrae especialmente la evolución de los productos digitales, y sobre
        todo cómo <strong>la animación y la comunicación visual</strong> pueden
        hacer más comprensible el software complejo. Busco un equipo en el que
        pueda trabajar de cerca con diseño e ingeniería y aportar a productos
        reales.
      </p>
    </>
  ),
};

export default function About() {
  const t = useStrings();

  return (
    <section
      id='about'
      data-focus
      data-fade
      aria-labelledby='about-title'
      className='scroll-mt-16 lg:mb-36 lg:scroll-mt-24'
    >
      <h2 id='about-title' className='mb-8'>
        {t.about}
      </h2>
      <div className='max-w-[600px] space-y-4 leading-relaxed'>
        {paragraphs[useLang()]}
      </div>
    </section>
  );
}
