'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import gallery from '@/data/gallery.json';

const { handle, profile, reels } = gallery;
const videos = gallery.videos.map(film => ({
  ...film,
  poster: '/medya/videolar/' + film.slug + '-kapak.webp',
  file: '/medya/videolar/' + film.slug + '.mp4',
}));
const mix = Array.from({ length: Math.max(videos.length, reels.length) },
  (_, i) => [reels[i], videos[i]]).flat().filter(Boolean);
const groups = { 'Tümü': mix, 'Videolar': videos, 'Instagram': reels };

function duration(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

export default function MediaGallery() {
  const [filter, setFilter] = useState('Tümü');
  const [item, setItem] = useState(null);
  const strip = useRef(null);
  const viewer = useRef(null);

  function open(entry) {
    setItem(entry);
    viewer.current.showModal();
  }

  function slide(direction) {
    const row = strip.current;
    const max = row.scrollWidth - row.clientWidth;
    const step = row.children[1].offsetLeft - row.children[0].offsetLeft;
    const wrap = direction > 0 ? row.scrollLeft >= max - 1 : row.scrollLeft <= 1;
    row.scrollTo({ left: wrap ? (direction > 0 ? 0 : max) : row.scrollLeft + step * direction });
  }

  return (
    <section className="media-gallery" id="galeri" aria-labelledby="gallery-title">
      <div className="mg-inner">
        <div className="mg-heading">
          <h2 id="gallery-title">Kısa anlatımlar ve hareket</h2>
          <a className="ig-profile" href={profile} target="_blank" rel="noopener noreferrer">
            <i aria-hidden="true" />@{handle} ↗
          </a>
        </div>
        <div className="mg-controls">
          <div className="mg-filters" role="group" aria-label="Galeri filtresi">
            {Object.keys(groups).map(name => (
              <button key={name} type="button" aria-pressed={filter === name}
                onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
          <div className="mg-arrows">
            <button type="button" aria-label="Önceki kare" onClick={() => slide(-1)}>←</button>
            <button type="button" aria-label="Sonraki kare" onClick={() => slide(1)}>→</button>
          </div>
        </div>
        <ul className="mg-strip" key={filter} ref={strip}>
          {groups[filter].map(entry => (
            <li className="mg-card" key={entry.poster}>
              <Image src={entry.poster} alt={entry.alt || ''} fill unoptimized />
              {entry.url ? (
                <>
                  <a className="mg-action" href={entry.url} target="_blank" rel="noopener noreferrer">
                    <span className="mg-label"><i aria-hidden="true" />Reels</span>
                    <strong>{entry.title}</strong>
                    <span>Instagram’da izle ↗</span>
                  </a>
                  <button type="button" className="mg-expand" aria-label={entry.title + ' fotoğrafını büyüt'}
                    onClick={() => open(entry)}>⛶</button>
                </>
              ) : (
                <>
                  <button type="button" className="mg-action" onClick={() => open(entry)}>
                    <span className="mg-label"><b aria-hidden="true" />{duration(entry.duration)}</span>
                    <strong>{entry.title}</strong>
                    <span>Videoyu izle</span>
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
        <div className="mg-end">
          <p>Videolar genel bilgilendirme amaçlıdır. Kişisel programınız için hekiminize ve fizyoterapistinize danışın.</p>
        </div>
      </div>
      <dialog ref={viewer} className="mg-viewer" aria-label={item?.title}
        onClose={() => setItem(null)} onClick={event => {
          if (event.target === viewer.current) viewer.current.close();
        }}>
        <div className="mg-bar">
          <strong>{item?.title}</strong>
          <button type="button" onClick={() => viewer.current.close()} aria-label="Kapat">×</button>
        </div>
        {item && (item.file ? (
          <video controls playsInline autoPlay src={item.file} poster={item.poster} aria-label={item.title}>
            {item.captions && <track kind="captions" src={item.file.replace('.mp4', '.vtt')}
              srcLang="tr" label="Türkçe" default />}
          </video>
        ) : (
          <>
            <Image src={item.poster} alt={item.alt} width={480} height={640} unoptimized />
            <a href={item.url} target="_blank" rel="noopener noreferrer">Instagram’da izle ↗</a>
          </>
        ))}
      </dialog>
    </section>
  );
}
