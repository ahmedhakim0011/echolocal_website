import Link from 'next/link';
import { Icon } from '@/components/Icons';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="page wrap not-found">
      <Icon name="mark" className="get-mark" />
      <h1 className="page-title">This page isn’t here.</h1>
      <p className="sub">It may have moved, or the link may be wrong.</p>
      <div className="cta-row">
        <Link className="btn" href="/">Go home</Link>
        <Link className="btn btn-ghost" href="/blog/">Read the blog</Link>
      </div>
    </div>
  );
}
