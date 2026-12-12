'use client';

import { useRef, useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import gallery from '@/data/gallery.json';

const videos = gallery.videos.map(film => ({
  ...film,
  poster: '/medya/videolar/' + film.slug + '-kapak.webp',
  file: '/medya/videolar/' + film.slug + '.mp4',
}));

const ratios = {
  'oturarak-omuz-hareketi': 576 / 320,
  'matta-kalca-hareketleri': 648 / 1000,
  'ice-basma': 576 / 800,
  'tenisci-dirsegi-direnc': 576 / 574,
  'tenisci-dirsegi-esnetme': 576 / 468,
  'topuk-ayak-tabani': 600 / 540,
};

function duration(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

export default function MediaGallery() {
  const [index, setIndex] = useState(1);
  const player = useRef(null);
  const list = useRef(null);
  const current = videos[index];
  const ratio = ratios[current.slug] || 9 / 16;

  useEffect(() => {
    const video = player.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let started = false;
    function sync() {
      // A playlist tap can scroll the player back before a queued observer event arrives.
      const bounds = video.getBoundingClientRect();
      const visibleHeight = Math.min(innerHeight, bounds.bottom) - Math.max(0, bounds.top);
      const visible = bounds.height > 0 && visibleHeight >= bounds.height * 0.45;
      if (!visible || document.hidden) {
        if (!video.paused && !video.matches(':fullscreen')) video.pause();
      } else if (!started && !motion.matches && !navigator.connection?.saveData) {
        started = true;
        video.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
      }
    }

    const observer = new IntersectionObserver(sync, { threshold: [0, 0.45, 0.5] });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  function select(next) {
    const position = (next + videos.length) % videos.length;
    const video = player.current;
    if (position !== index) {
      // Start the chosen video in the tap handler, including on mobile Safari.
      flushSync(() => setIndex(position));
    } else {
      video.currentTime = 0;
    }
    video.play().catch(() => {});
    if (video.getBoundingClientRect().top < 70 || video.getBoundingClientRect().bottom > window.innerHeight) {
      video.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    const row = list.current.children[position];
    list.current.scrollTop = row.offsetTop - (list.current.clientHeight - row.offsetHeight) / 2;
  }

  return (
    <section className="cinema" id="galeri" aria-labelledby="cinema-title">
      <div className="cinema-inner">
        <div className="cinema-heading">
          <h2 id="cinema-title">Hareketi izleyin</h2>
          <div className="cinema-step">
            <button type="button" onClick={() => select(index - 1)} aria-label="Önceki video">←</button>
            <span>{index + 1} / {videos.length}</span>
            <button type="button" onClick={() => select(index + 1)} aria-label="Sonraki video">→</button>
          </div>
        </div>
        <div className="cinema-body">
          <div className="cinema-screen">
            <video ref={player} style={{ aspectRatio: ratio, '--film-width': ratio }} src={current.file} controls playsInline muted preload="none"
              poster={current.poster} aria-label={current.title} onPlay={() => {
                document.querySelectorAll('video').forEach(other => {
                  if (other !== player.current && !other.paused) other.pause();
                });
              }}>
              {current.captions && <track key={current.slug} kind="captions"
                src={current.file.replace('.mp4', '.vtt')} srcLang="tr" label="Türkçe" default />}
            </video>
          </div>
          <div className="cinema-info">
            <div className="cinema-now" aria-live="polite">
              <h3>{current.title}</h3>
              <p>{current.description}</p>

            </div>
            <ol ref={list} className="cinema-list" aria-label="Video listesi">
              {videos.map((film, i) => (
                <li key={film.slug}>
                  <button type="button" onClick={() => select(i)} aria-current={index === i ? 'true' : undefined}>
                    <Image src={film.poster} alt="" width={76} height={54} unoptimized />
                    <span>{film.title}</span>
                    <time dateTime={'PT' + film.duration + 'S'}>{duration(film.duration)}</time>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="cinema-note">
          <p>Videolar genel bilgilendirme amaçlıdır. Kişisel programınız için hekiminize ve fizyoterapistinize danışın.</p>
        </div>
      </div>
    </section>
  );
}
