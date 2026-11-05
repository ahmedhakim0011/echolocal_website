import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ImageCredit } from '@/components/blog/visuals';
import { Icon } from '@/components/Icons';
import { JsonLd } from '@/components/Chrome';
import { formatDate, getPost, posts } from '@/lib/posts';
import { site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: [post.image.src],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { Body, image } = post;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="page article">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: `${site.url}${image.src}`,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        }}
      />
      <header className="article-head">
        <Link className="back" href="/blog/">All articles</Link>
        <span className="post-tag">{post.tag}</span>
        <h1 className="article-title">{post.title}</h1>
        <p className="post-meta">{formatDate(post.date)} · {post.minutes} min read · By the EchoLocal team</p>
      </header>
      <figure className="article-hero">
        <img src={image.src} width={image.width} height={image.height} alt={image.alt} fetchPriority="high" />
        <figcaption><ImageCredit image={image} /></figcaption>
      </figure>
      <div className="prose">
        <Body />
        <section className="sources" aria-labelledby="sources-h">
          <h2 id="sources-h">Sources</h2>
          <ul>
            {post.sources.map((s) => (
              <li key={s.url}>
                {s.url.startsWith('/') ? <Link href={s.url}>{s.label}</Link> : <a href={s.url} rel="noreferrer">{s.label}</a>}
              </li>
            ))}
          </ul>
          <p>Checked on 5 November 2026. This article is general information, not legal, medical or security advice.</p>
        </section>
      </div>
      <aside className="article-cta">
        <Icon name="mark" className="article-cta-mark" />
        <div>
          <h2>Your next recording can stay on your phone.</h2>
          <p>Offline transcription for iPhone and Android. No account, no upload.</p>
        </div>
        <Link className="btn" href="/#get">Get the app</Link>
      </aside>
      <nav className="related" aria-labelledby="related-h">
        <h2 id="related-h">Keep reading</h2>
        <div className="post-grid">
          {related.map((p) => (
            <Link className="post-card" href={`/blog/${p.slug}/`} key={p.slug}>
              <img src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} loading="lazy" />
              <span className="post-tag">{p.tag}</span>
              <h3>{p.title}</h3>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
