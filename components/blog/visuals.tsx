import type { ReactNode } from 'react';
import type { SiteImage } from '@/lib/images';
import { Screen } from '../Screen';

export function ImageCredit({ image }: { image: SiteImage }) {
  return (
    <>
      Photo: <a href={image.sourceUrl} rel="noreferrer">{image.creator}</a> on {image.sourceName},{' '}
      <a href={image.licenseUrl} rel="noreferrer">{image.license}</a>.{image.note ? ` ${image.note}` : ''}
    </>
  );
}

export function Photo({ image, caption }: { image: SiteImage; caption?: string }) {
  return (
    <figure className="fig fig-photo">
      <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
      <figcaption>{caption && <>{caption} </>}<ImageCredit image={image} /></figcaption>
    </figure>
  );
}

export function Callout({ title, children, tone = 'purple' }: { title: string; children: ReactNode; tone?: 'purple' | 'sand' | 'sage' }) {
  return (
    <aside className={`callout callout-${tone}`}>
      <p className="callout-title">{title}</p>
      <div>{children}</div>
    </aside>
  );
}

/* Two paths for the same recording. */
export function DataFlow() {
  const cloud = ['Your phone', 'The internet', "The provider's servers"];
  return (
    <figure className="fig">
      <div className="flow">
        <div className="flow-card flow-cloud">
          <p className="flow-title">Cloud transcription</p>
          <ol className="flow-path">
            {cloud.map((n) => <li key={n}>{n}</li>)}
          </ol>
          <p className="flow-sub">Once it arrives, the policies of the company decide:</p>
          <ul className="flow-tags">
            <li>How long it is kept</li>
            <li>Which staff can open it</li>
            <li>Which vendors process it</li>
            <li>Model training</li>
            <li>Legal requests</li>
          </ul>
        </div>
        <div className="flow-card flow-local">
          <p className="flow-title">On-device transcription</p>
          <div className="flow-boundary">
            <span className="flow-boundary-label">Your phone</span>
            <ol className="flow-path flow-path-local">
              <li>Microphone or file</li>
              <li>Speech model</li>
              <li>Encrypted library</li>
            </ol>
          </div>
          <p className="flow-sub">The recording leaves only if you export or share it. Then the risks move to wherever you send it, and to the phone itself.</p>
        </div>
      </div>
      <figcaption>The same recording, two routes. A provider&apos;s rules may be careful, but on the left you depend on them.</figcaption>
    </figure>
  );
}

/* Handling by how much harm a leak would do. */
export function RiskLadder() {
  const rows = [
    { level: 'Low', tone: 'sage', example: 'A public talk, a press conference, your own notes', action: 'Almost any tool will do. Choose for accuracy and convenience.' },
    { level: 'Medium', tone: 'sand', example: 'An unpublished interview with a named source, embargoed material', action: 'Keep it local where you can. If you upload, read the retention and training terms first, then delete the file from the service afterwards.' },
    { level: 'High', tone: 'purple', example: 'A source who could lose their job, freedom or safety if identified', action: 'Do not upload it. Ask your security team, limit who can reach the file, and consider whether you need a transcript at all.' },
  ];
  return (
    <figure className="fig">
      <ol className="ladder">
        {rows.map((r) => (
          <li className={`ladder-row ladder-${r.tone}`} key={r.level}>
            <span className="ladder-level">{r.level}</span>
            <div>
              <p className="ladder-example">{r.example}</p>
              <p className="ladder-action">{r.action}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption>A starting point for your own policy, not a rule. Your newsroom&apos;s security team knows your situation better.</figcaption>
    </figure>
  );
}

/* Bars are true to scale against medium's 2.1 GB of memory. Figures from the whisper.cpp README. */
export function ModelChart() {
  const rows = [
    { name: 'Tiny', disk: '75 MiB', mem: '~273 MB', cls: 'tiny', tier: 'Free, installed' },
    { name: 'Base', disk: '142 MiB', mem: '~388 MB', cls: 'base', tier: 'Free' },
    { name: 'Small', disk: '466 MiB', mem: '~852 MB', cls: 'small', tier: 'Pro' },
    { name: 'Medium', disk: '1.5 GiB', mem: '~2.1 GB', cls: 'medium', tier: 'Pro' },
  ];
  return (
    <figure className="fig">
      <div className="chart" role="img" aria-label="Storage and memory by model. Tiny: 75 MiB on disk, about 273 MB of memory. Base: 142 MiB, about 388 MB. Small: 466 MiB, about 852 MB. Medium: 1.5 GiB, about 2.1 GB.">
        <div className="chart-legend" aria-hidden="true">
          <span><i className="key key-disk" />On disk</span>
          <span><i className="key key-mem" />In memory while running</span>
        </div>
        {rows.map((r) => (
          <div className="chart-row" key={r.name} aria-hidden="true">
            <p className="chart-name">{r.name}<small>{r.tier}</small></p>
            <div className="chart-bars">
              <div className="chart-line"><i className={`cbar cbar-disk d-${r.cls}`} /><span className="mono">{r.disk}</span></div>
              <div className="chart-line"><i className={`cbar cbar-mem m-${r.cls}`} /><span className="mono">{r.mem}</span></div>
            </div>
          </div>
        ))}
      </div>
      <figcaption>Each model needs noticeably more memory than its file size. Source: <a href="https://github.com/ggml-org/whisper.cpp" rel="noreferrer">whisper.cpp README</a>.</figcaption>
    </figure>
  );
}

export function ModelCards() {
  const cards = [
    { name: 'Tiny', tone: 'plain', fit: 'Clear speech, quick notes, older phones.', note: 'Already installed, so it works the moment you open the app.' },
    { name: 'Base', tone: 'plain', fit: 'Everyday dictation and voice memos.', note: 'A small free download, and the first upgrade worth trying.' },
    { name: 'Small', tone: 'sand', fit: 'Interviews, meetings, audio with some noise.', note: 'Worth testing if Base keeps tripping on names or accents.' },
    { name: 'Medium', tone: 'purple', fit: 'Hard recordings where accuracy beats speed.', note: 'Needs about 2.1 GB of free memory, so it suits newer phones.' },
  ];
  return (
    <div className="model-cards">
      {cards.map((c) => (
        <article className={`model-card model-${c.tone}`} key={c.name}>
          <h3>{c.name}</h3>
          <p className="model-fit">{c.fit}</p>
          <p>{c.note}</p>
        </article>
      ))}
    </div>
  );
}

/* The same cue in both formats, with the differences marked. */
export function CueAnatomy() {
  return (
    <figure className="fig">
      <div className="cues">
        <div className="cue">
          <p className="cue-title">clip.srt</p>
          <pre className="cue-code">
            <mark className="mk mk-sand">1</mark>{'\n'}
            00:00:04<mark className="mk mk-purple">,</mark>000 --&gt; 00:00:09<mark className="mk mk-purple">,</mark>200{'\n'}
            Before we start, this recording{'\n'}
            stays on my phone.
          </pre>
        </div>
        <div className="cue">
          <p className="cue-title">clip.vtt</p>
          <pre className="cue-code">
            <mark className="mk mk-sage">WEBVTT</mark>{'\n\n'}
            00:00:04<mark className="mk mk-purple">.</mark>000 --&gt; 00:00:09<mark className="mk mk-purple">.</mark>200{' '}<mark className="mk mk-sage">line:0</mark>{'\n'}
            Before we start, this recording{'\n'}
            stays on my phone.
          </pre>
        </div>
      </div>
      <ul className="cue-key">
        <li><i className="key mk-sand" />SRT numbers each cue</li>
        <li><i className="key mk-purple" />Comma or dot before the milliseconds</li>
        <li><i className="key mk-sage" />WebVTT&apos;s required header and optional cue settings</li>
      </ul>
      <figcaption>One cue, two formats. The differences are small, which is why a mismatched file can fail without an obvious reason.</figcaption>
    </figure>
  );
}

export function Compare({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={`Comparison of ${head.slice(1).join(' and ')}`}>
      <table className="table">
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* A numbered walkthrough beside real app screenshots. */
export function PhoneSteps({ steps }: { steps: { screen: string; alt: string; title: string; text: ReactNode }[] }) {
  return (
    <ol className="phone-steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <div className="phone phone-small"><Screen name={s.screen} alt={s.alt} /></div>
          <div>
            <span className="phone-step-n">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="check">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}
