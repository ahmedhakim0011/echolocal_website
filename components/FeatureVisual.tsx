import { Screen } from './Screen';

/* Illustrations of app features that have no screenshot yet, drawn in HTML so they follow
   light and dark mode. Text is sample content; each one says so to screen readers. */

export type VisualName =
  | 'captions'
  | 'speakers'
  | 'summary'
  | 'translate'
  | 'video'
  | 'subtitles'
  | 'vocabulary'
  | 'offline'
  | `screen:${string}`;

function Captions() {
  return (
    <figure className="fv fv-captions" aria-label="Illustration of caption mode: large yellow text on black, with a reply box below.">
      <div className="cap-top" aria-hidden="true"><span className="cap-live"><i />Live captions</span><span>Aa</span></div>
      <p className="cap-text" aria-hidden="true">
        <span className="cap-old">The train to Leeds leaves from platform four.</span>{' '}
        Your ticket is valid on the next one too, so there is no rush.
      </p>
      <div className="cap-reply" aria-hidden="true">
        <span className="cap-reply-label">Type to reply</span>
        <span className="cap-reply-text">Thank you, which way is platform four?</span>
      </div>
    </figure>
  );
}

function Speakers() {
  const rows = [
    { who: 'Speaker 1', tone: 'purple', t: '00:00:04', text: 'Can we lock the launch date before Friday?' },
    { who: 'Maya', tone: 'sand', t: '00:00:09', text: 'Yes, if design signs off the store screenshots tomorrow.' },
    { who: 'Speaker 1', tone: 'purple', t: '00:00:15', text: 'Then let’s say the 24th, and I’ll tell support.' },
  ];
  return (
    <figure className="fv fv-card" aria-label="Illustration of a transcript with speaker labels, one renamed to Maya.">
      <div aria-hidden="true">
        {rows.map((r, i) => (
          <div className="spk-row" key={i}>
            <div className="spk-meta"><span className={`spk spk-${r.tone}`}>{r.who}</span><span className="stamp">{r.t}</span></div>
            <p>{r.text}</p>
          </div>
        ))}
        <p className="fv-note">Tap a name to rename it everywhere in the transcript.</p>
      </div>
    </figure>
  );
}

function Summary() {
  return (
    <figure className="fv fv-card" aria-label="Illustration of an on-device summary with action items.">
      <div aria-hidden="true">
        <p className="fv-label">Summary · made on this device</p>
        <p className="sum-text">The team agreed to launch on the 24th if the store screenshots are approved tomorrow. Support needs the date by Friday.</p>
        <p className="fv-label sum-gap">Action items</p>
        <ul className="sum-items">
          <li><b>Maya</b> Approve store screenshots, tomorrow</li>
          <li><b>Speaker 1</b> Tell support the launch date, Friday</li>
        </ul>
        <p className="fv-note">Check it against the transcript. Summaries can miss or misread things.</p>
      </div>
    </figure>
  );
}

function Translate() {
  return (
    <figure className="fv fv-card" aria-label="Illustration: speech in French written out as English text.">
      <div className="tr-grid" aria-hidden="true">
        <div className="tr-side">
          <p className="fv-label">Spoken · Français</p>
          <p lang="fr">On se retrouve devant la gare à dix heures.</p>
        </div>
        <span className="tr-arrow">→</span>
        <div className="tr-side tr-en">
          <p className="fv-label">Written · English</p>
          <p>We’ll meet in front of the station at ten.</p>
        </div>
      </div>
      <p className="fv-note" aria-hidden="true">Translated on the phone, with no connection.</p>
    </figure>
  );
}

function Video() {
  const audio = ['MP3', 'M4A', 'WAV', 'AAC', 'FLAC', 'OGG', 'Opus', 'AIFF', 'CAF', 'WMA'];
  const video = ['MP4', 'MOV', 'M4V', 'MKV', 'WebM', 'AVI', '3GP'];
  return (
    <figure className="fv fv-card" aria-label="Illustration of the file formats EchoLocal can import.">
      <div aria-hidden="true">
        <p className="fv-label">Audio</p>
        <ul className="fmt">{audio.map((f) => <li key={f}>{f}</li>)}</ul>
        <p className="fv-label sum-gap">Video</p>
        <ul className="fmt fmt-video">{video.map((f) => <li key={f}>{f}</li>)}</ul>
        <p className="fv-note">From the Files app, the photo library, or “Open with” and Share from other apps, including WhatsApp voice notes.</p>
      </div>
    </figure>
  );
}

function Subtitles() {
  return (
    <figure className="fv fv-card" aria-label="Illustration of a WebVTT subtitle file with speaker voice tags.">
      <pre className="fv-code" aria-hidden="true">{`WEBVTT

00:00:04.000 --> 00:00:08.600
<v Maya>Before we start, this
recording stays on my phone.

00:00:08.900 --> 00:00:12.400
<v Sam>Good. We can stop
whenever you like.`}</pre>
    </figure>
  );
}

function Vocabulary() {
  return (
    <figure className="fv fv-card" aria-label="Illustration of the custom words list with names and terms.">
      <div aria-hidden="true">
        <p className="fv-label">Names and terms</p>
        <ul className="vocab">
          <li>Dr. Okonkwo</li><li>metoprolol</li><li>Kubernetes</li><li>Saoirse</li><li>EBITDA</li>
        </ul>
        <p className="fv-note">One per line. EchoLocal suggests these spellings to the speech model.</p>
      </div>
    </figure>
  );
}

function Offline() {
  const rows = ['Record and transcribe', 'Import audio and video', 'Speaker labels', 'Summaries', 'Translate to English', 'Search, edit, export'];
  return (
    <figure className="fv fv-card" aria-label="Illustration: every core feature works in airplane mode.">
      <div aria-hidden="true">
        <p className="fv-label">Airplane mode on</p>
        <ul className="fv-status">
          {rows.map((r) => <li key={r}><span>{r}</span><em className="st st-ok">Works</em></li>)}
        </ul>
      </div>
    </figure>
  );
}

export function FeatureVisual({ name, alt }: { name: VisualName; alt?: string }) {
  if (name.startsWith('screen:')) {
    return <div className="phone fv-phone"><Screen name={name.slice(7)} alt={alt ?? ''} priority /></div>;
  }
  switch (name) {
    case 'captions': return <Captions />;
    case 'speakers': return <Speakers />;
    case 'summary': return <Summary />;
    case 'translate': return <Translate />;
    case 'video': return <Video />;
    case 'subtitles': return <Subtitles />;
    case 'vocabulary': return <Vocabulary />;
    default: return <Offline />;
  }
}
