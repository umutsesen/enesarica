'use client';

import { useState } from 'react';
import Link from 'next/link';
import groups from '@/data/conditions.json';

function fold(text) {
  return text.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('ı', 'i');
}

export default function ConditionIndex() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('');
  const words = fold(query.trim()).split(/\s+/);
  const keywords = words.filter(word => !/^agri(si|lari)?$/.test(word));
  const terms = keywords.length ? keywords : ['agri'];
  const visible = groups.filter(group => !area || group.label === area).map(group => ({
    ...group,
    items: group.items.filter(item => {
      const match = fold([item.name, item.aliases, item.question, item.description, item.answer, item.note].join(' '));
      return terms.every(term => match.includes(term));
    }),
  })).filter(group => group.items.length);
  const count = visible.reduce((total, group) => total + group.items.length, 0);

  return (
    <div className="condition-index">
      <div className="condition-tools">
        <label htmlFor="find-topic">Yazılarda ara (ör. omuz)</label>
        <div className="lookup">
          <input type="search" autoComplete="off" id="find-topic" maxLength={70} value={query}
            onChange={event => setQuery(event.target.value)} />
          <button type="button" onClick={() => { setArea(''); setQuery(''); document.getElementById('find-topic').focus(); }}>Temizle</button>
        </div>
        <div className="region-filter" role="group" aria-label="Konu grupları">
          {['', ...groups.map(group => group.label)].map(label => (
            <button type="button" key={label} aria-pressed={area === label}
              onClick={() => setArea(label)}>{label || 'Tümü'}</button>
          ))}
        </div>
        <p role="status">{count ? count + ' konu' : 'Eşleşme yok. Daha kısa bir kelime deneyin veya filtreleri temizleyin.'}</p>
      </div>
      {visible.map(({ label, items }) => (
        <section key={label} className="condition-group">
          <h2>{label}</h2>
          <div className="condition-list">
            {items.map(item => (
              <Link key={item.id} id={item.id} href={item.href} prefetch={false}>
                <span>{item.name}</span><strong>{item.question}</strong><i aria-hidden="true">↗</i>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
