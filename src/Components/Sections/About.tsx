export default function About() {
  return (
    <section
      id='about'
      aria-label='About me'
      className='mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24'
    >
      <h2 className='mb-8 text-sm font-semibold uppercase tracking-widest text-muted'>
        About
      </h2>

      <div className='max-w-[68ch] space-y-4 leading-relaxed text-text/80'>
        <p>
          When I encounter something I don&apos;t understand, I investigate it
          rather than work around it. I read documentation, explore different
          approaches and build{' '}
          <strong className='font-semibold text-[#01054E]'>
            small experiments
          </strong>{' '}
          to understand how things behave before committing to a solution. I
          also{' '}
          <strong className='font-semibold text-text'>
            document the reasoning
          </strong>{' '}
          behind my decisions, so they can be understood, discussed and
          revisited later.
        </p>

        <p>
          I&apos;m particularly drawn to the evolution of digital products,
          especially how{' '}
          <strong className='font-semibold text-text'>
            animation and visual communication
          </strong>{' '}
          can make complex software easier to understand. I&apos;m looking for a
          team where I can work closely with both design and engineering,
          contribute to real products and learn from more experienced
          developers.
        </p>
      </div>
    </section>
  );
}
