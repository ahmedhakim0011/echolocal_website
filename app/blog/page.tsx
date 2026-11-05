import type { Metadata } from 'next';
import Link from 'next/link';
import { formatDate, posts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Practical guides to private transcription, Whisper models, subtitles and getting more from your recordings.',
  alternates: { canonical: '/blog/' },
};

export default function BlogIndex() {
  const [lead, ...rest] = posts;
  return (
    <div className="page wrap">
      <header className="page-head">
        <h1 className="page-title">The EchoLocal blog</h1>
        <p className="sub">Practical guides to private transcription, speech models, subtitles and getting more from your recordings.</p>
      </header>

      <Link className="post-lead" href={`/blog/${lead.slug}/`}>
        <img src={lead.image.src} width={lead.image.width} height={lead.image.height} alt={lead.image.alt} fetchPriority="high" />
        <div>
          <span className="post-tag">{lead.tag}</span>
          <h2>{lead.title}</h2>
          <p>{lead.description}</p>
          <p className="post-meta">{formatDate(lead.date)} · {lead.minutes} min read</p>
        </div>
      </Link>

      <div className="post-grid">
        {rest.map((post) => (
          <Link className="post-card" href={`/blog/${post.slug}/`} key={post.slug}>
            <img src={post.image.src} width={post.image.width} height={post.image.height} alt={post.image.alt} loading="lazy" />
            <span className="post-tag">{post.tag}</span>
            <h2>{post.title}</h2>
            <p>{post.description}</p>
            <p className="post-meta">{formatDate(post.date)} · {post.minutes} min read</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
