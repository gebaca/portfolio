import { Link } from 'react-router-dom';
import { localPath, useLang } from './utils/i18n';
import { saveLang } from './utils/preferredLang';

/** Lleva a la misma página en el otro idioma. El padre tiene que ser relative. */
export default function LanguageLink({ page }: { page: '/' | '/archive' }) {
  const other = useLang() === 'en' ? 'es' : 'en';

  return (
    <Link
      to={localPath(other, page)}
      lang={other}
      hrefLang={other}
      onClick={() => saveLang(other)}
      className='absolute top-0 right-0 z-10 inline-flex min-h-11 items-center text-base underline hover:text-highlight lg:top-5 short:top-2'
    >
      {other === 'es' ? 'Español' : 'English'}
    </Link>
  );
}
