import { useEffect, useRef, useState } from 'react';

interface NavItem {
  label: string;
  targetId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', targetId: 'projects' },
  { label: 'Experience', targetId: 'experience' },
  { label: 'About', targetId: 'about' },
];

const CONTACT = {
  github: 'https://github.com/gebaca',
  linkedin: 'https://www.linkedin.com/in/gerard-bataller-canet-963394372/',
  phone: '+34 615 180 314',
  email: 'gerard.bataller.canet@gmail.com',
};

type CopyState = {
  field: 'phone' | 'email';
  ok: boolean;
} | null;

function GitHubIcon() {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 16 16'
      fill='currentColor'
      className='h-6 w-6'
      aria-hidden='true'
    >
      <path d='M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z' />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='currentColor'
      className='h-6 w-6'
      aria-hidden='true'
    >
      <path d='M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z' />
    </svg>
  );
}

export function NavList() {
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].targetId);

  // La sección activa es la última cuyo inicio ha pasado el 40 % de la ventana
  useEffect(() => {
    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = NAV_ITEMS[0].targetId;
      for (const { targetId } of NAV_ITEMS) {
        const top = document.getElementById(targetId)?.getBoundingClientRect().top;
        if (top !== undefined && top <= window.innerHeight * 0.4) {
          current = targetId;
        }
      }
      setActiveId(atEnd ? NAV_ITEMS[NAV_ITEMS.length - 1].targetId : current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <nav aria-label='In-page jump links'>
      <ul className='mt-6 flex flex-wrap gap-x-6 lg:mt-12 lg:w-max lg:flex-col short:mt-5'>
        {NAV_ITEMS.map((item) => (
          <li key={item.targetId}>
            <a
              href={`#${item.targetId}`}
              aria-current={activeId === item.targetId ? 'location' : undefined}
              className='flex min-h-11 items-center py-3 text-[19px] short:py-0 hover:text-highlight aria-[current]:font-semibold aria-[current]:text-highlight'
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** compact: en móvil cambia el teléfono y el correo por un solo enlace "Email". */
export function ContactLinks({ compact = false }: { compact?: boolean }) {
  const valueRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [copyState, setCopyState] = useState<CopyState>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      ok = false;
      // Deja el texto seleccionado para que baste con Ctrl+C
      const link = valueRefs.current[field];
      if (link) window.getSelection()?.selectAllChildren(link);
    }
    const next = { field, ok };
    setCopyState(next);
    window.setTimeout(() => {
      setCopyState((prev) => (prev === next ? null : prev));
    }, 2500);
  };

  const rows = [
    { field: 'phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replaceAll(' ', '')}` },
    { field: 'email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ] as const;

  return (
    <div className='flex flex-col items-start gap-2.5'>
      <ul className='-ml-2.5 flex items-center gap-2' aria-label='Profiles and CV'>
        <li className='shrink-0 text-xs'>
          <a
            href={CONTACT.github}
            target='_blank'
            rel='noreferrer noopener'
            aria-label='GitHub (opens in a new tab)'
            title='GitHub'
            className='flex size-11 items-center justify-center hover:text-highlight'
          >
            <span className='sr-only'>GitHub</span>
            <GitHubIcon />
          </a>
        </li>
        <li className='shrink-0 text-xs'>
          <a
            href={CONTACT.linkedin}
            target='_blank'
            rel='noreferrer noopener'
            aria-label='LinkedIn (opens in a new tab)'
            title='LinkedIn'
            className='flex size-11 items-center justify-center hover:text-highlight'
          >
            <span className='sr-only'>LinkedIn</span>
            <LinkedInIcon />
          </a>
        </li>
        <li>
          <a
            href='/docs/CV_GerardBC.pdf'
            target='_blank'
            rel='noopener noreferrer'
            className='flex min-h-11 items-center text-base underline hover:text-highlight'
          >
            View CV (PDF)
          </a>
        </li>
        {compact && (
          <li className='ml-2 lg:hidden'>
            <a
              href={`mailto:${CONTACT.email}`}
              className='flex min-h-11 items-center text-base underline hover:text-highlight'
            >
              Email
            </a>
          </li>
        )}
      </ul>

      <div
        className={`flex-col items-start text-base ${
          compact ? 'hidden lg:flex' : 'flex'
        }`}
      >
        {rows.map((row) => (
          <div key={row.field} className='flex items-center gap-2'>
            <a
              ref={(node) => {
                valueRefs.current[row.field] = node;
              }}
              href={row.href}
              className='flex min-h-11 items-center hover:text-highlight'
            >
              {row.value}
            </a>
            <button
              type='button'
              onClick={() => handleCopy(row.value, row.field)}
              aria-label={`Copy ${row.field}`}
              className='min-h-11 min-w-11 cursor-pointer text-[15px] text-muted hover:text-highlight'
            >
              {copyState?.field !== row.field
                ? 'copy'
                : copyState.ok
                  ? 'copied'
                  : 'press Ctrl+C'}
            </button>
          </div>
        ))}
        <p role='status' className='sr-only'>
          {copyState
            ? copyState.ok
              ? `${copyState.field} copied`
              : `Could not copy. The ${copyState.field} is selected, press Ctrl+C`
            : ''}
        </p>
      </div>
    </div>
  );
}

export default NavList;
