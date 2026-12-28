import StackList from '../StackList';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
  href?: string;
}

const experiences: ExperienceItem[] = [
  {
    company: 'Mutua Madrileña',
    role: 'Frontend Developer / UX/UI Design',
    period: 'Jan – Apr 2026',
    href: '/docs/mutua.pdf',
    description: [
      'Designed and implemented frontend interfaces for a web application that streamlines asset management for clients and the company.',
      'Worked with the technology team to integrate it into existing corporate workflows, using Jira and Confluence.',
    ],
    technologies: ['Frontend Development', 'UX/UI Design'],
  },
  {
    company: 'FICIV',
    role: 'Frontend Developer / UX/UI Design',
    period: 'Nov 2023 – Jul 2024',
    description: [
      'Developed an educational web game using C# and JavaScript, focusing on interaction and usability for children.',
      'Adapted the experience to institutional requirements and supported its integration into the official website.',
    ],
    technologies: ['C#', 'JavaScript', 'Unity', 'UX/UI Design'],
  },
  {
    company: 'Consum',
    role: 'Frontend Developer / UX/UI Design',
    period: 'May – Aug 2023',
    description: [
      'Programmed user logic in Unity (C#) and adjusted the design based on real user feedback.',
      'Improved usability based on user feedback and coordinated implementation with a team of 10.',
    ],
    technologies: ['Unity', 'C#', 'UX/UI Design'],
  },
];

export default function Experience() {
  return (
    <section id='experience' className='scroll-mt-24'>
      <h2 data-fade className='mb-8'>Experience</h2>

      <div className='space-y-14'>
        {experiences.map((experience) => {
          const isClickable = Boolean(experience.href);

          return (
            <article
              key={experience.company}
              data-focus
              data-fade
              className={`group grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr] sm:gap-6 ${
                isClickable ? 'cursor-pointer' : ''
              }`}
            >
              {/* Date */}
              <p className='pt-px text-[15px] text-muted'>
                {experience.period}
              </p>

              {/* Experience details */}
              <div>
                <h3>
                  {experience.href ? (
                    <a
                      href={experience.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`${experience.role}, ${experience.company}: Letter of recommendation (PDF, opens in a new tab)`}
                      className='underline group-hover:text-highlight'
                    >
                      {/* Cubre toda la tarjeta <article> (con relative) para que cualquier clic abra el PDF */}
                      <span
                        aria-hidden='true'
                        className='absolute -inset-x-4 -inset-y-3 z-0 sm:-inset-x-6 sm:-inset-y-4'
                      />
                      <span className='relative z-10'>
                        {experience.role}
                        {', '}
                        {experience.company}
                      </span>
                    </a>
                  ) : (
                    <span>
                      {experience.role}
                      {', '}
                      {experience.company}
                    </span>
                  )}
                </h3>
                {experience.href && (
                  <p aria-hidden='true' className='mt-1 text-[15px] text-muted'>
                    Recommendation letter (PDF)
                  </p>
                )}

                <ul className='relative z-10 mt-3 space-y-2 pointer-events-none'>
                  {experience.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                {/* Technologies */}
                <p className='relative z-10 mt-3 text-[15px] text-muted'>
                  <span className='sr-only'>Skills: </span>
                  <StackList items={experience.technologies} />
                </p>
              </div>
            </article>
          );
        })}
      </div>
      <a
        data-fade
        href='/docs/CV_GerardBC.pdf'
        target='_blank'
        rel='noopener noreferrer'
        className='mt-12 inline-block font-semibold underline hover:text-highlight'
      >
        View CV (PDF)
      </a>
    </section>
  );
}
