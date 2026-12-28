/** Pantallas pequeñas: no caben las tiras, así que dos casas encendidas abren la página. */
export default function HouseBand() {
  return (
    <div aria-hidden='true' className='relative h-46 overflow-hidden lg:hidden'>
      <div data-lit className='house absolute bottom-0 -left-2.5 h-[170px] w-[170px]'>
        <img src='/casas/noche/izquierda/h1.webp' alt='' />
        <img src='/casas/noche/izquierda/h1-luz.webp' alt='' className='light' />
      </div>
      <div data-lit className='house absolute -right-2.5 bottom-0 h-[167px] w-[170px]'>
        <img src='/casas/noche/derecha/h1.webp' alt='' />
        <img src='/casas/noche/derecha/h1-luz.webp' alt='' className='light' />
      </div>
    </div>
  );
}
