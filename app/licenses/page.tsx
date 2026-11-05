import type { Metadata } from 'next';
import { images } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Licenses and credits',
  description: 'The open-source software, fonts and photographs behind EchoLocal and this website.',
  alternates: { canonical: '/licenses/' },
};

const APP = [
  ['OpenAI Whisper models', 'MIT', 'Speech recognition', 'https://github.com/openai/whisper'],
  ['whisper.cpp', 'MIT', 'Runs the models on your phone', 'https://github.com/ggml-org/whisper.cpp'],
  ['Silero VAD', 'MIT', 'Detects speech and skips silence', 'https://github.com/snakers4/silero-vad'],
  ['FFmpeg', 'LGPL v2.1 or later', 'Converts audio formats', 'https://ffmpeg.org/'],
  ['SQLite3MultipleCiphers', 'MIT', 'Encrypted database', 'https://github.com/utelle/SQLite3MultipleCiphers'],
  ['SQLite', 'Public domain', 'Database', 'https://sqlite.org/'],
];

const SITE = [
  ['Next.js', 'MIT', 'https://github.com/vercel/next.js'],
  ['React', 'MIT', 'https://github.com/facebook/react'],
  ['GSAP', 'GSAP standard no-charge license', 'https://gsap.com/licensing/'],
  ['Phosphor Icons', 'MIT', 'https://phosphoricons.com/'],
];

const FONTS = [
  ['Outfit', '/assets/fonts/OFL-Outfit.txt'],
  ['Inter', '/assets/fonts/OFL-Inter.txt'],
  ['JetBrains Mono', '/assets/fonts/OFL-JetBrainsMono.txt'],
];

export default function Licenses() {
  return (
    <article className="page legal">
      <header>
        <h1 className="page-title">Licenses and credits</h1>
        <p className="sub">EchoLocal is built on excellent open work. Thank you to everyone behind it.</p>
      </header>
      <div className="prose">
        <h2>In the app</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Software in the app">
          <table className="table">
            <thead><tr><th scope="col">Component</th><th scope="col">License</th><th scope="col">Used for</th></tr></thead>
            <tbody>
              {APP.map(([name, license, use, url]) => (
                <tr key={name}><th scope="row"><a href={url} rel="noreferrer">{name}</a></th><td>{license}</td><td>{use}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>The app lists the licenses of its other packages under Settings, Open-source licenses. FFmpeg’s source code is available from <a href="https://ffmpeg.org/download.html" rel="noreferrer">ffmpeg.org</a>.</p>

        <h2>On this website</h2>
        <ul>
          {SITE.map(([name, license, url]) => <li key={name}><a href={url} rel="noreferrer">{name}</a>: {license}</li>)}
        </ul>

        <h2>Fonts</h2>
        <p>All fonts are used under the SIL Open Font License 1.1.</p>
        <ul>
          {FONTS.map(([name, url]) => <li key={name}>{name}: <a href={url}>license text</a></li>)}
        </ul>

        <h2>Photographs</h2>
        <p>The app screenshots are our own, made with sample data. Photographs in our articles come from these sources.</p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Photograph credits">
          <table className="table">
            <thead><tr><th scope="col">Photo</th><th scope="col">By</th><th scope="col">License</th></tr></thead>
            <tbody>
              {Object.values(images).map((img) => (
                <tr key={img.src}>
                  <th scope="row"><a href={img.sourceUrl} rel="noreferrer">{img.alt}</a></th>
                  <td>{img.creator}, {img.sourceName}</td>
                  <td><a href={img.licenseUrl} rel="noreferrer">{img.license}</a>{'note' in img ? ` ${img.note}` : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  );
}
