import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { JsonLd, Stores } from '@/components/Chrome';
import OfflineSection from '@/components/landing/OfflineSection';
import TranscriptDemo from '@/components/landing/TranscriptDemo';
import LandingMotion from '@/components/landing/LandingMotion';
import { Screen } from '@/components/Screen';
import { posts } from '@/lib/posts';
import { site } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const STEPS = [
  { screen: 'record', title: 'Speak, or bring a file.', text: 'Dictate and watch the text appear as you talk, or import audio and video: voice memos, WhatsApp voice notes, MP3, M4A, MP4, MOV and more. Silence is skipped automatically.', alt: 'The record screen with a large record button.' },
  { screen: 'library', title: 'Everything lands in one library.', text: 'Titles, dates and durations in one list, with full-text search across every transcript. Add speaker labels, bookmarks and an on-device summary to any of them.', alt: 'The transcript library, listing saved recordings with their durations.' },
  { screen: 'models', title: 'Pick the model that fits your phone.', text: 'Tiny comes installed and works right away. Larger models take a one-time download and are more accurate.', alt: 'The model list showing Tiny, Base, Small and Medium with their download sizes.' },
];

const FEATURES = [
  { href: '/features/live-captions/', title: 'Live captions', text: 'Full-screen captions with large text and type-to-reply, for deaf and hard-of-hearing people.', isNew: true },
  { href: '/features/speaker-identification/', title: 'Speaker labels', text: 'See who said what. Rename a speaker once and it changes everywhere.', isNew: true },
  { href: '/features/ai-meeting-notes/', title: 'On-device summaries', text: 'A summary and action items from any transcript, written by an AI model on your phone.', isNew: true },
  { href: '/features/translate-audio-to-english/', title: 'Translate to English', text: 'Speech in 18 other languages, written out in English, live or from a file.', isNew: true },
  { href: '/features/transcribe-video-to-text/', title: 'Video to text', text: 'MP4, MOV, MKV, WebM and more. Only the audio is kept, and nothing is uploaded.', isNew: true },
  { href: '/features/whatsapp-voice-message-to-text/', title: 'WhatsApp voice notes', text: 'Share a voice message to EchoLocal and read it, in its language or in English.', isNew: true },
  { href: '/features/voice-memo-to-text/', title: 'Voice memo to text', text: 'Transcribe Voice Memos and Android recordings of any length, in 19 languages.' },
  { href: '/features/srt-subtitle-generator/', title: 'SRT and VTT subtitles', text: 'Timed subtitles from any video, with line-length and cue settings and speaker tags.' },
  { href: '/features/offline-transcription/', title: 'Offline transcription', text: 'Whisper runs on the phone. Encrypted with AES-256, no account, works in airplane mode.' },
];

const LANGUAGES: { native: string; name?: string; lang: string; rtl?: boolean }[] = [
  { native: 'English', lang: 'en' },
  { native: 'العربية', name: 'Arabic', lang: 'ar', rtl: true },
  { native: '中文', name: 'Chinese', lang: 'zh-Hans' },
  { native: 'Nederlands', name: 'Dutch', lang: 'nl' },
  { native: 'Français', name: 'French', lang: 'fr' },
  { native: 'Deutsch', name: 'German', lang: 'de' },
  { native: 'Bahasa Indonesia', name: 'Indonesian', lang: 'id' },
  { native: 'Italiano', name: 'Italian', lang: 'it' },
  { native: '日本語', name: 'Japanese', lang: 'ja' },
  { native: '한국어', name: 'Korean', lang: 'ko' },
  { native: 'Polski', name: 'Polish', lang: 'pl' },
  { native: 'Português', name: 'Portuguese', lang: 'pt' },
  { native: 'Русский', name: 'Russian', lang: 'ru' },
  { native: 'Español', name: 'Spanish', lang: 'es' },
  { native: 'Svenska', name: 'Swedish', lang: 'sv' },
  { native: 'Türkçe', name: 'Turkish', lang: 'tr' },
  { native: 'Українська', name: 'Ukrainian', lang: 'uk' },
  { native: 'اردو', name: 'Urdu', lang: 'ur', rtl: true },
  { native: 'Tiếng Việt', name: 'Vietnamese', lang: 'vi' },
];

const FAQ = [
  { q: 'What is EchoLocal?', a: 'EchoLocal is an offline transcription app for iPhone and Android. It turns speech, audio files and videos into timestamped, editable text using the Whisper model on your phone, and adds live captions, speaker labels, summaries and translation to English, with no account and no upload.' },
  { q: 'Does anything I record leave my phone?', a: 'No. Audio and transcripts stay on the device unless you export or share them yourself. The app only goes online when you download an optional model (a larger speech model, speaker labels or summaries), or buy or restore Pro.' },
  { q: 'Do I need an account?', a: 'No. There is no sign-up and nothing to log in to.' },
  { q: 'How is my data stored?', a: 'Recordings and transcripts are encrypted with AES-256 on your phone, with the keys held in its secure storage. You can also turn on an app lock.' },
  { q: 'What happens if I lose my phone or delete the app?', a: 'There is no cloud copy, so your transcripts go with it. Export anything you want to keep somewhere else.' },
  { q: 'How accurate is it?', a: 'It depends on the language, the speaker, the recording and the model. Larger models are more accurate. Try your own audio on Tiny and Base, which are free.' },
  { q: 'Is it HIPAA compliant?', a: 'EchoLocal has no HIPAA or SOC 2 certification. Keeping audio on the device can support your obligations, but check with your compliance team before using it for regulated work.' },
  { q: 'Which phones does it run on?', a: 'iPhones and iPads on iOS 16.4 or later and Android phones on Android 10 or later. If a model is too large for your phone\'s memory, the app marks it "Not recommended" and says why. Summaries need Apple Intelligence on iOS 26, or a phone with about 6 GB of memory.' },
  { q: 'Is there a subscription?', a: 'No. The free plan has no time limit. Pro is a one-time purchase that adds unlimited summaries and speaker labels, the larger models, files of any length, batch import and SRT and VTT subtitles.' },
  { q: 'Can it transcribe video and WhatsApp voice messages?', a: 'Yes. Import MP4, MOV, MKV, WebM and other videos, or share a WhatsApp voice note to EchoLocal. Only the audio is used, and it is transcribed on the phone.' },
];

export default function Home() {
  return (
    <>
      <LandingMotion />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: `${site.url}/`, logo: `${site.url}/assets/brand/apple-touch-icon.png` },
            { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, publisher: { '@id': `${site.url}/#org` }, inLanguage: 'en' },
            {
              '@type': 'MobileApplication',
              '@id': `${site.url}/#app`,
              name: site.name,
              url: `${site.url}/`,
              description: 'Offline transcription app for iPhone and Android. Turns speech, audio and video into timestamped, editable text on the device, with live captions, speaker labels, on-device summaries, translation to English and SRT/VTT export. No account and no upload.',
              applicationCategory: 'ProductivityApplication',
              operatingSystem: 'iOS 16.4 or later, Android 10 or later',
              publisher: { '@id': `${site.url}/#org` },
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free to download. Pro is an optional one-time in-app purchase.' },
              featureList: FEATURES.map((f) => f.title),
              inLanguage: LANGUAGES.map((l) => l.lang),
              screenshot: [`${site.url}/assets/screens/editor-light.jpg`, `${site.url}/assets/screens/library-light.jpg`, `${site.url}/assets/screens/record-light.jpg`],
              ...(site.appStoreUrl || site.playStoreUrl ? { sameAs: [site.appStoreUrl, site.playStoreUrl].filter(Boolean) } : {}),
            },
            { '@type': 'FAQPage', '@id': `${site.url}/#faq`, mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          ],
        }}
      />

      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="badge badge-sage" data-h><span className="pulse" />Offline transcription for iPhone and Android</p>
            <h1 data-h>Speech becomes text, <span className="soft">and never leaves your phone.</span></h1>
            <p className="lede" data-h>Transcribe recordings, videos and voice notes, follow conversations with live captions, and get speaker labels and summaries. It all runs on your phone, with no account, no upload and no subscription.</p>
            <div className="cta-row" data-h>
              <a className="btn" href="#get">Get the app <span className="btn-ico"><Icon name="arrow" /></span></a>
              <a className="btn btn-ghost" href="#how">See how it works</a>
            </div>
          </div>
          <div className="hero-phone">
            <div className="echo" aria-hidden="true">
              <i className="line line-1" />
              <i className="line line-2" />
              <i className="line line-3" />
              <i className="line-dot" />
            </div>
            <div className="phone" data-h-phone>
              <Screen name="editor" priority alt="The EchoLocal editor showing an interview transcript with timestamps above each block and playback controls below." />
            </div>
          </div>
        </div>
      </section>

      <section className="section offline" id="offline" aria-labelledby="offline-h">
        <OfflineSection />
      </section>

      <section className="section features-home" id="features" aria-labelledby="feat-h">
        <div className="wrap">
          <h2 id="feat-h" data-r>Everything you need from a recording, on one private app.</h2>
          <p className="sub" data-r>Each of these runs on the phone. The newest arrived in the latest update.</p>
          <ul className="feat-grid">
            {FEATURES.map((f) => (
              <li key={f.href} data-r>
                <Link href={f.href}>
                  {f.isNew && <span className="feat-new">New</span>}
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <span className="more">Learn more</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section how" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h" className="how-title" data-r>From voice to searchable text.</h2>
          <div className="how-grid">
            <div className="how-steps">
              {STEPS.map((step, i) => (
                <article className={i === 0 ? 'step is-on' : 'step'} data-screen={step.screen} key={step.screen}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className="phone phone-inline"><Screen name={step.screen} alt={step.alt} /></div>
                </article>
              ))}
            </div>
            <div className="how-stage" aria-hidden="true">
              <div className="phone phone-stage">
                {STEPS.map((step, i) => (
                  <Screen key={step.screen} name={step.screen} alt="" className={i === 0 ? 'stage-img is-on' : 'stage-img'} data-screen={step.screen} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section demo" id="demo" aria-labelledby="demo-h">
        <div className="wrap">
          <div className="demo-head" data-r>
            <h2 id="demo-h">Tap a word. Jump to that moment.</h2>
            <p className="sub">Every word keeps its timestamp, even after you edit the words around it. Try it on this sample. It has no sound.</p>
          </div>
          <TranscriptDemo />
        </div>
      </section>

      <section className="section langs" id="languages" aria-labelledby="langs-h">
        <div className="wrap">
          <h2 id="langs-h" data-r>19 languages, each in its own script.</h2>
          <p className="sub" data-r>Pick yours, or let the app detect it. Accuracy varies by language, voice and model, so try yours on the free models first.</p>
          <ul className="lang-wall">
            {LANGUAGES.map((l) => (
              <li key={l.lang}>
                <b lang={l.lang} dir={l.rtl ? 'rtl' : undefined}>{l.native}</b>
                {l.name && <span>{l.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section who" id="who" aria-labelledby="who-h">
        <div className="wrap">
          <h2 id="who-h" data-r>Made for audio that shouldn&apos;t travel.</h2>
          <div className="bento">
            <article className="cell cell-purple" data-r>
              <h3><Link href="/use-cases/interview-transcription/">Journalists and researchers</Link></h3>
              <p>Transcribe a confidential interview, with speaker labels, without handing the recording to anyone else&apos;s server.</p>
              <ul className="chips"><li>MP3</li><li>M4A</li><li>WAV</li><li>OGG</li><li>MP4</li><li>MOV</li></ul>
            </article>
            <article className="cell cell-plain" data-r>
              <h3><Link href="/use-cases/lecture-transcription/">Students</Link></h3>
              <p>Capture a whole lecture in a hall with no signal, bookmark what matters, then search it before the exam.</p>
              <p className="find" aria-label="Example search for due process, with three matches in a lecture"><span className="find-q">due process</span><span className="mono find-n">3 matches</span></p>
            </article>
            <article className="cell cell-sand" data-r>
              <h3>Legal and healthcare</h3>
              <p>Client and patient audio stays on the phone, encrypted with AES-256, behind an optional app lock.</p>
              <p className="big-mono" aria-hidden="true">AES-256</p>
            </article>
            <article className="cell cell-sage" data-r>
              <h3><Link href="/features/srt-subtitle-generator/">Creators</Link></h3>
              <p>Import a video, check the words, and export SRT or VTT subtitles for your editor.</p>
              <pre className="mini" aria-label="Example of an SRT subtitle cue">{`1
00:00:04,000 --> 00:00:09,200
Before we start, this recording
stays on my phone.`}</pre>
            </article>
            <article className="cell cell-plain" data-r>
              <h3><Link href="/features/live-captions/">Deaf and hard of hearing</Link></h3>
              <p>Full-screen captions in large type, with a box to type your reply. No signal needed.</p>
            </article>
            <article className="cell cell-purple" data-r>
              <h3><Link href="/use-cases/meeting-transcription/">Teams and meetings</Link></h3>
              <p>Put the phone on the table and get a transcript, speaker labels and action items, with no bot in the call and no upload.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pricing" id="pricing" aria-labelledby="price-h">
        <div className="wrap">
          <h2 id="price-h" data-r>Pay once for Pro, or never.</h2>
          <p className="sub" data-r>No subscription and no per-minute fees, because no server is doing the work.</p>
          <div className="plans">
            <article className="plan" data-r>
              <h3>Free</h3>
              <p className="plan-note">The core app, for as long as you want it.</p>
              <ul className="ticks">
                <li>Unlimited live dictation and live captions</li>
                <li>Tiny and Base models</li>
                <li>Import audio and video up to 15 minutes, one at a time</li>
                <li>3 on-device summaries and 3 speaker-labelled recordings a month</li>
                <li>Translate to English, custom words, bookmarks</li>
                <li>Export TXT and Markdown</li>
              </ul>
            </article>
            <article className="plan plan-pro" data-r>
              <h3>Pro</h3>
              <p className="plan-note">One-time purchase. Works offline after that.</p>
              <ul className="ticks">
                <li>Everything in Free</li>
                <li>Unlimited summaries and speaker labels</li>
                <li>Small and Medium models</li>
                <li>Import files of any length</li>
                <li>Queue several files at once</li>
                <li>Export SRT and VTT subtitles, with styling</li>
              </ul>
            </article>
          </div>
          <div className="sizes" id="sizes" data-r>
            <h3>What each model takes up on your phone</h3>
            <dl className="size-rows">
              <div><dt>Tiny</dt><dd><i className="bar b-tiny" /><span className="mono">75 MB</span></dd></div>
              <div><dt>Base</dt><dd><i className="bar b-base" /><span className="mono">142 MB</span></dd></div>
              <div><dt>Small <small>Pro</small></dt><dd><i className="bar b-small" /><span className="mono">466 MB</span></dd></div>
              <div><dt>Medium <small>Pro</small></dt><dd><i className="bar b-medium" /><span className="mono">1.5 GB</span></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <h2 id="faq-h" data-r>Questions</h2>
          <div className="faq-list" data-r>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<Icon name="plus" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-blog" aria-labelledby="blog-h">
        <div className="wrap">
          <div className="home-blog-head" data-r>
            <h2 id="blog-h">From the blog</h2>
            <Link className="btn btn-ghost btn-small" href="/blog/">All articles</Link>
          </div>
          <div className="post-grid post-grid-3">
            {posts.slice(0, 3).map((post) => (
              <Link className="post-card" href={`/blog/${post.slug}/`} key={post.slug} data-r>
                <img src={post.image.src} width={post.image.width} height={post.image.height} loading="lazy" alt={post.image.alt} />
                <span className="post-tag">{post.tag}</span>
                <h3>{post.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="get" id="get" aria-labelledby="get-h">
        <div className="wrap get-inner" data-r>
          <Icon name="mark" className="get-mark" />
          <h2 id="get-h">Your next recording can stay on your phone.</h2>
          <Stores />
        </div>
      </section>
    </>
  );
}
