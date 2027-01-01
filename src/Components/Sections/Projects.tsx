import { Link } from 'react-router-dom';
import { showcaseProjects, linkLabels } from '../utils/projects';
import type { ShowcaseProject } from '../utils/projects';
import { localPath, useLang, useStrings } from '../utils/i18n';
import ProjectVideo from '../ProjectVideo';
import StackList from '../StackList';

function ProjectCard({ project }: { project: ShowcaseProject }) {
  const t = useStrings();
  const lang = useLang();
  const { media, link } = project;
  const linkLabel = linkLabels[link.kind][lang];
  const href = typeof link.href === 'string' ? link.href : link.href[lang];
  const note = media.note?.[lang];
  // El enlace del título es el principal; estos repiten destino solo para el ratón
  const mouseLink = {
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-hidden': true,
    tabIndex: -1,
  } as const;

  return (
    <article data-focus data-fade className='py-6'>
      <h3 className='text-[22px] leading-snug'>
        <a
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`${linkLabel}: ${project.title} (${t.newTab})`}
          className='block-title underline hover:text-highlight'
        >
          {project.title}
        </a>
      </h3>
      {project.subtitle && (
        <p className='text-[15px] text-muted'>{project.subtitle[lang]}</p>
      )}

      <p className='mt-2.5 max-w-[600px]'>{project.description[lang]}</p>

      {project.results && (
        <p className='mt-2.5 max-w-[540px] text-[15px] text-muted'>
          {project.results[lang]}
        </p>
      )}

      <div className='relative mt-5'>
        {media.kind === 'video' ? (
          <ProjectVideo media={media} label={media.alt[lang]} />
        ) : (
          <img
            src={media.image[lang]}
            width={media.width}
            height={media.height}
            alt={media.alt[lang]}
            loading='lazy'
            className='shot h-auto w-full'
          />
        )}
        <a {...mouseLink} className='absolute inset-0 z-10' />
      </div>

      <p className='mt-3.5 flex flex-wrap gap-x-5 text-[15px] text-muted'>
        <a {...mouseLink} className='underline hover:text-highlight'>
          {linkLabel}
        </a>
        {project.stack && (
          <span>
            <span className='sr-only'>{t.technologies}: </span>
            <StackList items={project.stack} />
          </span>
        )}
        {note && <span>{note}</span>}
      </p>
    </article>
  );
}

export default function Projects() {
  const t = useStrings();
  const lang = useLang();

  return (
    <section
      id='projects'
      aria-labelledby='projects-title'
      className='min-h-screen scroll-mt-20'
    >
      <h2 data-fade id='projects-title' className='mb-2'>
        {t.projects}
      </h2>

      <div className='space-y-6'>
        {showcaseProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Link
        data-fade
        to={localPath(lang, '/archive')}
        className='mt-7 inline-flex min-h-11 items-center font-semibold underline hover:text-highlight'
      >
        {t.viewAll}
      </Link>
    </section>
  );
}
