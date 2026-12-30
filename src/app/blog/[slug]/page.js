import Artwork from '@/app/components/Artwork';
import TrainingRecord from '../TrainingRecord';

import { createPageMetadata } from '@/lib/metadata';
import { PERSON_ID, SITE_URL } from '@/lib/site';
import { storyImage } from '@/data/storyImage';
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPost, getAllBlogPosts, compileContent } from "@/lib/mdx";

function formatDate(date) {
  return new Date(date).toLocaleDateString("tr-TR", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return { title: "Yazı Bulunamadı | Fzt. Enes Arıca" };
  }
  return createPageMetadata({
    title: post.title.length <= 42 ? `${post.title} | Fzt. Enes Arıca` : post.title,
    description: post.description,
    path: '/blog/' + slug,
    type: 'article',
    editorial: post.editorial,
    publishedTime: post.date,
    modifiedTime: post.updatedDate || post.date,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const html = await compileContent(post.content);

  const allPosts = getAllBlogPosts();
  const currentTags = new Set((post.tags || []).map((t) => t.toLowerCase()));
  const related = allPosts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const tagOverlap = (p.tags || [])
        .map((t) => t.toLowerCase())
        .filter((t) => currentTags.has(t)).length;
      const categoryMatch = p.category && p.category === post.category ? 1 : 0;
      return { ...p, _score: tagOverlap * 2 + categoryMatch };
    })
    .sort((a, b) => {
      if (b._score !== a._score) return b._score - a._score;
      return new Date(b.date) - new Date(a.date);
    })
    .slice(0, 4);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.description,
    "image": storyImage(SITE_URL, '/blog/' + slug)?.url,
    "author": post.editorial ? undefined : {
      "@type": "Person",
      "@id": PERSON_ID,
      "name": "Fzt. Enes Arıca",
      "jobTitle": "Fizyoterapist",
      "url": "https://www.fizyoterapistenesarica.com/hakkimda",
      "image": "https://www.fizyoterapistenesarica.com/imgs/enes-arica.webp",
      "sameAs": [
        "https://www.fizyoterapistenesarica.com"
      ]
    },
    "publisher": {
      "@type": "Person",
      "@id": PERSON_ID,
      "name": "Fzt. Enes Arıca",
      "url": "https://www.fizyoterapistenesarica.com"
    },
    "datePublished": post.date,
    "dateModified": post.updatedDate || post.date,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.fizyoterapistenesarica.com/blog/${slug}`
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://www.fizyoterapistenesarica.com" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.fizyoterapistenesarica.com/blog" },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://www.fizyoterapistenesarica.com/blog/${slug}` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <header className="reading-header">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Sayfa yolu" className="flex flex-wrap gap-3 mb-8 text-sm">
            <Link href="/" className="underline underline-offset-4">Enes Arıca</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="underline underline-offset-4">Rehberler</Link>
          </nav>
          {post.category && (
            <span className="text-sage-700 text-sm font-semibold">
              {post.category}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl font-semibold text-forest-900 tracking-tight mt-3">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6 text-sm text-gray-600">
            <span>Yayın: <time dateTime={post.date}>{formatDate(post.date)}</time></span>
            {post.updatedDate && post.updatedDate !== post.date && (
              <span>Güncelleme: <time dateTime={post.updatedDate}>{formatDate(post.updatedDate)}</time></span>
            )}
            <span>&middot;</span>
            <span>{post.readingTime} dk okuma</span>
            {post.editorial && <span>Bilgi notu</span>}
            {post.author && (
              <>
                <span>&middot;</span>
                <Link href="/hakkimda" className="underline underline-offset-4 hover:text-sage-700">{post.author}</Link>
              </>
            )}
          </div>
          {post.recordFields && (
            <a className="mt-4 inline-flex min-h-11 items-center underline underline-offset-4" href="#antrenman-formu">
              Yazdırılabilir antrenman formuna geç ↓
            </a>
          )}
        </div>
        <Artwork slug={slug} priority />
      </header>

      <div className="py-8 md:py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tıbbi bilgilendirme uyarısı */}
          <aside className="mb-8 border-l-2 border-sage-300 pl-5">
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong className="font-semibold text-forest-900">Bilgilendirme:</strong>{' '}
              Bu yazı genel bilgi verir ve hekim değerlendirmesinin yerini tutmaz.
              Şikâyetleriniz için hekiminize başvurun. Fizyoterapi hekim yönlendirmesiyle
              planlanır. Sonuçlar kişiye göre değişir.
            </p>
          </aside>

          <article
            className="prose prose-lg reading-copy max-w-none text-gray-600"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {post.recordFields && <TrainingRecord fields={post.recordFields} />}

          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl p-8 bg-forest-900 text-center">
            <h2 className="text-xl font-semibold text-white mb-2">
              İçerik hakkında
            </h2>
            <p className="text-gray-300 text-sm mb-6">
              Bu yazı kişisel değerlendirme veya uygulama önerisi yerine geçmez. İçerikle ilgili sorularınız için editörün iletişim bilgileri aşağıdadır.
            </p>
            <Link
              href="/iletisim"
              className="inline-block bg-sage-600 text-white text-sm font-medium px-8 py-3 rounded-lg hover:bg-sage-700 transition-colors"
            >
              İletişim bilgileri
            </Link>
          </div>

          {!post.editorial && <div className="mt-8 rounded-2xl p-8 border border-gray-100">
            <h3 className="font-semibold text-forest-900">Fzt. Enes Arıca</h3>
            <p className="text-gray-600 text-sm mt-2">
              Omurga sağlığı, ağrı yönetimi ve hareket kalitesi üzerine çalışan
              fizyoterapist. Yazılarımda klinik karar verme sürecimi ve danışanlarıma
              anlattığım pratik çerçeveyi paylaşıyorum.
            </p>
          </div>}

          {related.length > 0 && (
            <div className="mt-16">
              <span className="text-sage-600 text-xs font-medium tracking-widest uppercase">
                Devamını Oku
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold text-forest-900 mt-2 mb-8">
                İlgili Yazılar
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="more-stories"
                  >
                    <Artwork slug={r.slug} thumbnail />
                    {r.category && (
                      <span className="text-xs font-medium text-sage-600 uppercase tracking-wider">
                        {r.category}
                      </span>
                    )}
                    <h3 className="font-semibold text-forest-900 group-hover:text-sage-600 transition-colors mt-2 leading-snug">
                      {r.title}
                    </h3>
                    {r.description && (
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        {r.description}
                      </p>
                    )}
                    <time className="text-sm text-gray-600 mt-3 block">
                      {formatDate(r.date)}
                    </time>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
