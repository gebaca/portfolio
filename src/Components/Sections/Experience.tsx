import StackList from '../StackList';
import { useLang, useStrings } from '../utils/i18n';
import type { Localized } from '../utils/i18n';

interface ExperienceItem {
  company: string;
  period: Localized;
  description: Localized<string[]>;
  technologies: string[];
  letter?: string; // carta de recomendación (PDF)
}

// El mismo puesto en las tres empresas
const ROLE: Localized = {
  en: 'Frontend Developer / UX/UI Design',
  es: 'Frontend Developer / Diseño UX/UI',
};

const experiences: ExperienceItem[] = [
  {
    company: 'Mutua Madrileña',
    period: { en: 'Jan – Apr 2026', es: 'Ene – Abr 2026' },
    letter: '/docs/mutua.pdf',
    description: {
      en: [
        'Designed and implemented frontend interfaces for a web application that streamlines asset management for clients and the company.',
        'Worked with the technology team to integrate it into existing corporate workflows, using Jira and Confluence.',
      ],
      es: [
        'Diseñé e implementé interfaces frontend para una aplicación web que agiliza la gestión de activos para los clientes y la empresa.',
        'Trabajé con el equipo de tecnología para integrarla en los flujos de trabajo de la empresa, con Jira y Confluence.',
      ],
    },
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'SQL',
      'Figma',
      'Ubuntu',
      'Bitbucket',
      'Jira',
    ],
  },
  {
    company: 'FICIV',
    period: { en: 'Nov 2023 – Jul 2024', es: 'Nov 2023 – Jul 2024' },
    description: {
      en: [
        'Developed an educational web game using C# and JavaScript, focusing on interaction and usability for children.',
        'Adapted the experience to institutional requirements and supported its integration into the official website.',
      ],
      es: [
        'Desarrollé un juego web educativo con C# y JavaScript, centrado en la interacción y la usabilidad para niños.',
        'Adapté la experiencia a los requisitos institucionales y colaboré en su integración en la web oficial.',
      ],
    },
    technologies: ['C#', 'JavaScript', 'Unity', 'UX/UI Design'],
  },
  {
    company: 'Consum',
    period: { en: 'May – Aug 2023', es: 'May – Ago 2023' },
    description: {
      en: [
        'Worked in a team on a video game in Unity, as UX designer and C# developer.',
        'Improved its design and usability based on real user feedback, and coordinated implementation with the team of 10.',
      ],
      es: [
        'Trabajé en equipo en un videojuego en Unity, en diseño UX y programación en C#.',
        'Mejoré su diseño y su usabilidad a partir de comentarios de usuarios reales, y coordiné la implementación con el equipo, de 10 personas.',
      ],
    },
    technologies: ['Unity', 'C#', 'UX/UI Design'],
  },
];

export default function Experience() {
  const t = useStrings();
  const lang = useLang();

  return (
    <section id='experience' className='scroll-mt-24'>
      <h2 data-fade className='mb-8'>{t.experience}</h2>

      <div className='space-y-14'>
        {experiences.map((experience) => (
          <article
            key={experience.company}
            data-focus
            data-fade
            className='grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr] sm:gap-6 lg:grid-cols-1 lg:gap-2 xl:grid-cols-[140px_1fr] xl:gap-6'
          >
            <p className='pt-px text-[15px] text-muted'>{experience.period[lang]}</p>

            <div>
              <h3 className='block-title'>{experience.company}</h3>
              <p className='text-[15px] text-muted'>{ROLE[lang]}</p>

              <ul className='mt-3 max-w-[600px] space-y-2'>
                {experience.description[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className='mt-3 text-[15px] text-muted'>
                <span className='sr-only'>{t.technologies}: </span>
                <StackList items={experience.technologies} />
              </p>

              {experience.letter && (
                <a
                  href={experience.letter}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-1 inline-flex min-h-11 items-center font-semibold underline hover:text-highlight'
                >
                  {t.letter}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <a
        data-fade
        href={t.cvFile}
        target='_blank'
        rel='noopener noreferrer'
        className='mt-9 inline-flex min-h-11 items-center font-semibold underline hover:text-highlight'
      >
        {t.cv}
      </a>
    </section>
  );
}
