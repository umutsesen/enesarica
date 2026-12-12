'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import gallery from '@/data/gallery.json';

const { handle, profile, reels } = gallery;

export default function Instagram() {
  const dialog = useRef(null);
  const [photo, setPhoto] = useState(null);

  return (
    <section className="journal-ig" id="instagram" aria-labelledby="instagram-title">
      <div className="cinema-inner">
        <div className="cinema-heading">
          <h2 id="instagram-title">Instagram’dan kareler</h2>
          <a className="ig-profile" href={profile} target="_blank" rel="noopener noreferrer">@{handle} ↗</a>
        </div>
        <ul className="ig-photos">
          {reels.map(reel => (
            <li key={reel.url}>
              <button type="button" aria-label={reel.title + ' fotoğrafını büyüt'}
                onClick={() => { setPhoto(reel); dialog.current.showModal(); }}>
                <Image src={reel.poster} alt={reel.alt} unoptimized width={360} height={450} />
              </button>
              <a href={reel.url} target="_blank" rel="noopener noreferrer">
                {reel.title}<span>Reels videosunu izle ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dialog} className="ig-view" aria-label={photo?.title} onClose={() => setPhoto(null)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div>
          <strong>{photo?.title}</strong>
          <button type="button" onClick={() => dialog.current.close()} aria-label="Kapat">×</button>
        </div>
        {photo && <>
          <Image src={photo.poster} alt={photo.alt} unoptimized width={480} height={640} />
          <a href={photo.url} target="_blank" rel="noopener noreferrer">Instagram’da izle ↗</a>
        </>}
      </dialog>
    </section>
  );
}
