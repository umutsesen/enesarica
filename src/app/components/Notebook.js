import Artwork from '@/app/components/Artwork';

import Link from 'next/link';
import notes from '@/data/notes.json';

export default function Notebook({ index = false }) {
  const Heading = index ? 'h1' : 'h2';
  const Title = index ? 'h2' : 'h3';
  return (
    <section className="paper" aria-labelledby="notes-title">
      <div className="paper-inner">
        <div className="paper-head">
          <Heading id="notes-title">{index ? 'Fizyoterapi yazıları' : 'Spor ve denge notları'}</Heading>
          {!index && <Link href="/blog">Tüm yazılar <span aria-hidden="true">→</span></Link>}
        </div>
        <div className="paper-list">
          {notes.map(note => (
            <Link key={note.slug} className="paper-entry" href={'/blog/' + note.slug}>
              <i aria-hidden="true">↗</i>
              <Artwork slug={note.slug} thumbnail />
              <small>{note.category}</small>
              <Title>{note.title}</Title>
              <p>{note.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
