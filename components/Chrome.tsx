import Link from 'next/link';
import { Icon } from './Icons';
import { site } from '@/lib/site';
import { featurePages } from '@/content/pages/features';
import { useCasePages } from '@/content/pages/use-cases';
import { comparePages } from '@/content/pages/compare';

const pathOf = (p: { section: string; slug: string }) => `/${p.section}/${p.slug}/`;

function Brand() {
  return (
    <Link className="brand" href="/#top" aria-label="EchoLocal home">
      <Icon name="mark" className="brand-mark" />
      <span className="wordmark"><b>Echo</b><span>Local</span></span>
    </Link>
  );
}

export function Nav() {
  return (
    <header className="nav">
      <Brand />
      <nav className="nav-links" aria-label="Sections">
        <Link href="/features/">Features</Link>
        <Link href="/use-cases/">Use cases</Link>
        <Link href="/#pricing">Pricing</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/blog/">Blog</Link>
      </nav>
      <Link className="btn btn-small" href="/#get">Get the app</Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-inner">
        <Brand />
        <nav className="foot-links" aria-label="Features">
          {featurePages.map((p) => <Link key={p.slug} href={pathOf(p)}>{p.name}</Link>)}
        </nav>
        <nav className="foot-links" aria-label="Use cases and comparisons">
          {[...useCasePages, ...comparePages].map((p) => <Link key={p.slug} href={pathOf(p)}>{p.name}</Link>)}
        </nav>
        <nav className="foot-links" aria-label="Site">
          <Link href="/features/">All features</Link>
          <Link href="/blog/">Blog</Link>
          <Link href="/support/">Support</Link>
          <Link href="/privacy/">Privacy</Link>
          <Link href="/terms/">Terms</Link>
          <Link href="/licenses/">Licenses and credits</Link>
        </nav>
        <p className="foot-note">Transcription by whisper.cpp with OpenAI Whisper models. This site uses no cookies and no analytics.</p>
      </div>
    </footer>
  );
}

/** A value still to be supplied before launch. See lib/site.ts. */
export function Fill({ label }: { label: string }) {
  return <mark className="fill">[{label}]</mark>;
}

export function ContactEmail() {
  return site.contactEmail ? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : <Fill label="support email" />;
}

export function LegalName() {
  return site.legalName ? <>{site.legalName}</> : <Fill label="legal name of the publisher" />;
}

export function Stores() {
  const stores = [
    { name: 'App Store', icon: 'apple', url: site.appStoreUrl },
    { name: 'Google Play', icon: 'gplay', url: site.playStoreUrl },
  ];
  return (
    <div className="stores">
      {stores.map((s) =>
        s.url ? (
          <a className="store" href={s.url} key={s.name}>
            <Icon name={s.icon} />
            <span><small>Download on</small>{s.name}</span>
          </a>
        ) : (
          <div className="store" key={s.name}>
            <Icon name={s.icon} />
            <span><small>Coming soon</small>{s.name}</span>
          </div>
        ),
      )}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
