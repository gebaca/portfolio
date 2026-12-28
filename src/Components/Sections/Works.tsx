import { Link } from 'react-router-dom';
import { showcaseProjects, linkLabels } from '../utils/projects';
import type { ShowcaseProject } from '../utils/projects';
import StackList from '../StackList';

function ProjectCard({
  project,
  priority,
}: {
  project: ShowcaseProject;
  priority: boolean;
}) {
  const paragraphs = project.description
    ? project.description.split('\n\n')
    : [];
  const hasLink = Boolean(project.link?.href);
  const linkLabel = project.link ? linkLabels[project.link.kind] : '';

  return (
    <article
      data-focus
      data-fade
      className={`py-6 ${hasLink ? 'group cursor-pointer' : ''}`}
    >
      <h3 className='text-[22px] leading-snug'>
        {project.link?.href ? (
          <a
            href={project.link.href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${linkLabel}: ${project.title} (opens in a new tab)`}
            className='underline group-hover:text-highlight'
          >
            {/* Cubre toda la tarjeta para que cualquier clic abra el enlace */}
            <span
              aria-hidden='true'
              className='absolute -inset-x-4 -inset-y-1 z-0'
            />
            <span className='relative z-10'>{project.title}</span>
          </a>
        ) : (
          project.title
        )}
      </h3>
      {project.subtitle && (
        <p className='text-[15px] text-muted'>{project.subtitle}</p>
      )}

      {paragraphs.length > 0 && (
        <div className='pointer-events-none relative z-10 mt-2.5 space-y-3'>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      {project.results && (
        <p className='pointer-events-none relative z-10 mt-2.5 text-[15px] text-muted'>
          {project.results}
        </p>
      )}

      <picture className='pointer-events-none relative z-10 mt-5 block'>
        {project.poster && (
          <source
            media='(prefers-reduced-motion: reduce)'
            srcSet={project.poster}
          />
        )}
        <img
          src={project.image}
          alt={project.imageAlt ?? `${project.title} preview`}
          loading={priority ? 'eager' : 'lazy'}
          className='shot h-auto w-full'
        />
      </picture>

      <p className='pointer-events-none relative z-10 mt-3.5 flex flex-wrap gap-x-5 text-[15px] text-muted'>
        {linkLabel && <span aria-hidden='true'>{linkLabel}</span>}
        {project.stack && project.stack.length > 0 && (
          <span>
            <span className='sr-only'>Technologies: </span>
            <StackList items={project.stack} />
          </span>
        )}
      </p>
    </article>
  );
}

export default function Works() {
  return (
    <section
      id='works'
      aria-labelledby='works-title'
      className='min-h-screen scroll-mt-20'
    >
      <h2 data-fade id='works-title' className='mb-2'>
        Works
      </h2>

      <div className='space-y-6'>
        {showcaseProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            priority={index === 0}
          />
        ))}
      </div>

      <Link
        data-fade
        to='/archive'
        className='mt-10 inline-block font-semibold underline hover:text-highlight'
      >
        View all projects
      </Link>
    </section>
  );
}
