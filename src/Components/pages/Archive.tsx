import { Link } from 'react-router-dom';
import { archivedProjects } from '../utils/projects';
import StackList from '../StackList';
import { useFadeIn } from '../useFadeIn';

function displayUrl(url: string) {
  return new URL(url).hostname.replace(/^www\./, '');
}

export default function Archive() {
  useFadeIn();

  return (
    <main className='page-width min-h-screen py-16 md:py-22'>
      <Link
        data-fade
        to='/#projects'
        className='inline-flex min-h-11 items-center text-base underline hover:text-highlight'
      >
        Back
      </Link>

      <h1 data-fade className='mt-8'>All projects</h1>

      <table className='mt-12 w-full border-collapse text-left'>
        <thead>
          <tr data-fade className='border-b border-muted text-sm text-muted'>
            <th scope='col' className='py-4 pr-6 font-medium sm:w-[32%]'>
              Project
            </th>
            <th
              scope='col'
              className='hidden py-4 pr-6 font-medium lg:table-cell'
            >
              Built with
            </th>
            <th
              scope='col'
              className='hidden w-60 py-4 font-medium sm:table-cell'
            >
              Link
            </th>
          </tr>
        </thead>
        <tbody>
          {archivedProjects.map((project) => (
            <tr data-fade key={project.id} className='border-b border-line align-top'>
              <td className='py-5 pr-6 font-semibold text-text'>
                {project.url ? (
                  <a
                    href={project.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='underline hover:text-highlight'
                  >
                    {project.title}
                    <span className='sr-only'> (opens in a new tab)</span>
                  </a>
                ) : (
                  project.title
                )}
              </td>
              <td className='hidden py-5 pr-6 lg:table-cell'>
                <StackList items={project.stack} />
              </td>
              <td className='hidden py-5 sm:table-cell'>
                {project.url && (
                  <a
                    href={project.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-hidden='true'
                    tabIndex={-1}
                    className='text-text underline underline-offset-4 hover:text-highlight'
                  >
                    {displayUrl(project.url)}
                  </a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
