import { useEffect, useSyncExternalStore } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import HouseStrip from './Houses/HouseStrip';
import { useLang } from './utils/i18n';
import { pages } from './utils/meta';

// Al cambiar de ruta vuelve arriba, salvo que la URL lleve un #hash (entonces va a esa sección)
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

// Al navegar sin recargar, el título y el idioma del documento siguen a la página
function useDocumentMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/(.)\/$/, '$1');
    const page = pages.find((item) => item.path === path);
    if (!page) return;
    document.documentElement.lang = page.lang;
    document.title = page.title;
  }, [pathname]);
}

// Las tiras de casas solo se montan en pantallas anchas: en las pequeñas no caben
const wide = window.matchMedia('(min-width: 1024px)');

function subscribeWide(onChange: () => void) {
  wide.addEventListener('change', onChange);
  return () => wide.removeEventListener('change', onChange);
}

export default function Layout() {
  const lang = useLang();
  useDocumentMeta();
  const showHouses = useSyncExternalStore(subscribeWide, () => wide.matches);

  return (
    <>
      <ScrollToTop />
      {showHouses && (
        <>
          <HouseStrip side='left' />
          <HouseStrip side='right' />
        </>
      )}
      {/* relative z-10: el contenido queda por encima de las casas (z-0) */}
      <div className='relative z-10 overflow-x-clip'>
        {/* key: al cambiar de idioma la página se monta de nuevo */}
        <Outlet key={lang} />
      </div>
    </>
  );
}
