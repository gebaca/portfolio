import { useEffect, useSyncExternalStore } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import HouseStrip from './Houses/HouseStrip';
import { PARALLAX } from './Houses/motion';

// Al cambiar de ruta vuelve arriba, salvo que la URL lleve un #hash (entonces va a esa sección)
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

// Las casas solo se montan en pantallas anchas: en las pequeñas no caben
const wide = window.matchMedia('(min-width: 1024px)');

function subscribeWide(onChange: () => void) {
  wide.addEventListener('change', onChange);
  return () => wide.removeEventListener('change', onChange);
}

export default function Layout() {
  const showHouses = useSyncExternalStore(subscribeWide, () => wide.matches);

  return (
    <>
      <ScrollToTop />
      {showHouses && (
        <>
          <HouseStrip side='left' parallaxFactor={PARALLAX} />
          <HouseStrip side='right' parallaxFactor={PARALLAX} />
        </>
      )}
      {/* relative z-10: el contenido queda por encima de las casas (z-0) */}
      <div className='relative z-10'>
        <Outlet />
      </div>
    </>
  );
}
