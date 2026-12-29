import { useEffect, useRef, useState } from 'react';
import { useStrings } from './utils/i18n';
import type { ProjectMedia } from './utils/projects';

/**
 * Vídeo mudo en bucle con botón de pausa. No descarga nada hasta que se acerca
 * a la pantalla, y se para al salir. Con "reducir movimiento" no arranca solo.
 */
export default function ProjectVideo({
  media,
  label,
}: {
  media: ProjectMedia;
  label: string;
}) {
  const t = useStrings();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pausedByUser = useRef(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        // Si el navegador no deja arrancar, se queda la imagen fija y el botón
        else if (!pausedByUser.current) video.play().catch(() => {});
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={videoRef}
        src={media.video}
        poster={media.poster}
        width={media.width}
        height={media.height}
        aria-label={label}
        muted
        loop
        playsInline
        preload='none'
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className='shot aspect-[3/2] h-auto w-full object-cover sm:aspect-auto'
        style={{ objectPosition: media.mobileFocus }}
      />
      <button
        type='button'
        onClick={toggle}
        aria-label={`${playing ? t.pause : t.play}: ${label}`}
        className='absolute right-2 bottom-2 z-20 flex size-11 cursor-pointer items-center justify-center rounded-full bg-bg text-text hover:text-highlight'
      >
        <svg
          viewBox='0 0 24 24'
          fill='currentColor'
          className='size-5'
          aria-hidden='true'
        >
          {playing ? (
            <path d='M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' />
          ) : (
            <path d='M8 5v14l11-7z' />
          )}
        </svg>
      </button>
    </>
  );
}
