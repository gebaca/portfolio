import StackList from '../StackList';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
  technologies: string[];
  letter?: string; // carta de recomendación (PDF)
}

const experiences: ExperienceItem[] = [
  {
    company: 'Mutua Madrileña',
    role: 'Frontend Developer / UX/UI Design',
    period: 'Jan – Apr 2026',
    letter: '/docs/mutua.pdf',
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
        {experiences.map((experience) => (
          <article
            key={experience.company}
            data-focus
            data-fade
            className='grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr] sm:gap-6 lg:grid-cols-1 lg:gap-2 xl:grid-cols-[140px_1fr] xl:gap-6'
          >
            <p className='pt-px text-[15px] text-muted'>{experience.period}</p>

            <div>
              <h3 className='block-title'>{experience.company}</h3>
              <p className='text-[15px] text-muted'>{experience.role}</p>

              <ul className='mt-3 max-w-[600px] space-y-2'>
                {experience.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className='mt-3 text-[15px] text-muted'>
                <span className='sr-only'>Skills: </span>
                <StackList items={experience.technologies} />
              </p>

              {experience.letter && (
                <a
                  href={experience.letter}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-1 inline-flex min-h-11 items-center font-semibold underline hover:text-highlight'
                >
                  Read recommendation letter (PDF)
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <a
        data-fade
        href='/docs/CV_GerardBC.pdf'
        target='_blank'
        rel='noopener noreferrer'
        className='mt-9 inline-flex min-h-11 items-center font-semibold underline hover:text-highlight'
      >
        View CV (PDF)
      </a>
    </section>
  );
}
