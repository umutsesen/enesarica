import Artwork from '@/app/components/Artwork';

import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";

function formatDate(date) {
  return new Date(date).toLocaleDateString("tr-TR", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const posts = getAllPosts('blog', { includeNoindex: false });
  const [featured, ...rest] = posts;
  const sports = [];
  const archive = [];
  for (const post of rest) {
    const section = ['Spor', 'Denge'].includes(post.category) ? sports : archive;
    section.push(post);
  }

  return (
    <div className="journal">
      <header>
        <div className="editorial-shell">
          <h1>Fizyoterapi <em>yazıları</em></h1>
          <nav className="issue-jumps" aria-label="Yazı bölümleri">
            <a href="#spor">Spor ve denge ({sports.length})</a>
            <a href="#arsiv">Diğer yazılar ({archive.length})</a>
          </nav>
          {featured && (
            <Link href={'/blog/' + featured.slug} className="issue">
              <Artwork slug={featured.slug} thumbnail priority />
              <div>
                <small>Son yazı &nbsp; / &nbsp; {featured.readingTime} dk</small>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <span className="issue-read">Yazıyı oku &nbsp; ↗</span>
              </div>
            </Link>
          )}
        </div>
      </header>
      <section className="editorial-shell">
        <div className="issue-guide">
          <h2 id="spor">Spor ve denge</h2>
          <a href="#arsiv">Diğer yazılara geç ↓</a>
        </div>
        <div className="issue-grid">
          {sports.map(post => (
            <Link key={post.slug} href={'/blog/' + post.slug}>
              <Artwork slug={post.slug} thumbnail />
              <small>{post.category} &nbsp; / &nbsp; {post.readingTime} dk</small>
              <h3>{post.title}</h3>
            </Link>
          ))}
        </div>
        <div className="issue-guide">
          <h2 id="arsiv">Diğer yazılar</h2>
          <Link href="/blog/yalova-fizyoterapi-rehberi">İlk fizyoterapi görüşmesine hazırlık rehberi ↗</Link>
        </div>
        <div className="issue-grid">
          {archive.map(post => (
            <Link key={post.slug} href={'/blog/' + post.slug}>
              <Artwork slug={post.slug} thumbnail />
              <small><time dateTime={post.date}>{formatDate(post.date)}</time> &nbsp; / &nbsp; {post.readingTime} dk</small>
              <h3>{post.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
