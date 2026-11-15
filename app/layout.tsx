import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { IconSprite } from '@/components/Icons';
import { Footer, Nav } from '@/components/Chrome';
import { site } from '@/lib/site';
import './globals.css';
import './site.css';
import './pages.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'EchoLocal: Offline Transcription App for iPhone and Android',
    template: '%s | EchoLocal',
  },
  description: site.description,
  referrer: 'no-referrer',
  icons: {
    icon: { url: '/assets/brand/echolocal-mark.svg', type: 'image/svg+xml' },
    apple: '/assets/brand/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'EchoLocal: offline transcription that never leaves your phone',
    description: 'Speech to text, live captions, speaker labels and summaries on iPhone and Android. No account, no upload, no subscription.',
    images: ['/assets/brand/og.png'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#161415' },
  ],
};

/* No third-party requests, as on the original page. Next needs inline scripts for hydration and
   same-origin fetches for navigation; dev mode also needs eval, so this applies to builds only. */
const CSP =
  "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === 'production' && <meta httpEquiv="Content-Security-Policy" content={CSP} />}
        <link rel="preload" href="/assets/fonts/Outfit-SemiBold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/assets/fonts/Inter-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* Runs before first paint so the hero can animate in without a flash. LandingMotion removes the class. */}
        <script src="/assets/js/boot.js" />
      </head>
      <body>
        <IconSprite />
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
