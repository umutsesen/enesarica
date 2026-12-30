'use client';

import { useState } from 'react';
import Link from 'next/link';

const readings = [
  ['Kuvvet', 'Ağırlık antrenmanı günlüğü nasıl tutulur?', '/blog/agirlik-antrenmani-kayit'],
  ['İlk görüşme', 'Fizyoterapi kaç seans sürer?', '/blog/fizyoterapi-kac-seans-surer'],
  ['Günlük yaşam', 'Ofiste boyun ağrısı ve hareket molaları', '/blog/ofiste-boyun-agrisi'],
  ['Denge', 'Propriyosepsiyon nedir?', '/blog/propriyoseptif-egzersizler'],
  ['Pilates', 'Reformer ile klinik Pilates arasındaki fark', '/blog/reformer-klinik-pilates-farklari'],
];

export default function ReadingDesk() {
  const [index, setIndex] = useState(0);
  const [category, title, href] = readings[index];
  const move = delta => setIndex(current => (current + delta + readings.length) % readings.length);

  return (
    <section className="reading-desk" aria-label="Seçili yazılar">
      <div className="editorial-shell desk-row">
        <div className="desk-mark">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/ritim.png" />
            <img src="/ritim.gif" width="82" height="82" alt="" />
          </picture>
          <h2>Okuma önerisi</h2>
        </div>
        <div className="desk-story" aria-live="polite" aria-atomic="true">
          <Link href={href} key={href}>
            <span>{category}</span>
            {title} <i aria-hidden="true">↗</i>
          </Link>
        </div>
        <div className="desk-switch">
          <button type="button" onClick={() => move(-1)} aria-label="Önceki yazı">←</button>
          <span>{index + 1} / {readings.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Sonraki yazı">→</button>
        </div>
      </div>
    </section>
  );
}
