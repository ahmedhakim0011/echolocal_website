import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { JsonLd, Stores } from '@/components/Chrome';
import OfflineSection from '@/components/landing/OfflineSection';
import TranscriptDemo from '@/components/landing/TranscriptDemo';
import LandingMotion from '@/components/landing/LandingMotion';
import { Screen } from '@/components/Screen';
import { posts } from '@/lib/posts';

const STEPS = [
  { screen: 'record', title: 'Speak, or bring a file.', text: 'Dictate and watch the text appear as you talk, or import MP3, M4A, WAV, AAC and FLAC. Silence is skipped automatically.', alt: 'The record screen with a large record button.' },
  { screen: 'library', title: 'Everything lands in one library.', text: 'Titles, dates and durations in one list, with full-text search across every transcript you have saved.', alt: 'The transcript library, listing saved recordings with their durations.' },
  { screen: 'models', title: 'Pick the model that fits your phone.', text: 'Tiny comes installed and works right away. Larger models take a one-time download and are more accurate.', alt: 'The model list showing Tiny, Base, Small and Medium with their download sizes.' },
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
  { q: 'Does anything I record leave my phone?', a: 'No. Audio and transcripts stay on the device unless you export or share them yourself. The app only goes online when you download a larger model or buy or restore Pro.' },
  { q: 'Do I need an account?', a: 'No. There is no sign-up and nothing to log in to.' },
  { q: 'How is my data stored?', a: 'Recordings and transcripts are encrypted with AES-256 on your phone, with the keys held in its secure storage. You can also turn on an app lock.' },
  { q: 'What happens if I lose my phone or delete the app?', a: 'There is no cloud copy, so your transcripts go with it. Export anything you want to keep somewhere else.' },
  { q: 'How accurate is it?', a: 'It depends on the language, the speaker, the recording and the model. Larger models are more accurate. Try your own audio on Tiny and Base, which are free.' },
  { q: 'Is it HIPAA compliant?', a: 'EchoLocal has no HIPAA or SOC 2 certification. Keeping audio on the device can support your obligations, but check with your compliance team before using it for regulated work.' },
  { q: 'Which phones does it run on?', a: 'iPhones on iOS 16 or later and Android phones on Android 10 or later. If a model is too large for your phone\'s memory, the app marks it "Not recommended" and says why.' },
];

export default function Home() {
  return (
    <>
      <LandingMotion />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />

      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="badge badge-sage" data-h><span className="pulse" />Offline engine ready</p>
            <h1 data-h>Speech becomes text, <span className="soft">and never leaves the device.</span></h1>
            <p className="lede" data-h>Record or import audio and get timestamped, editable text. It all runs on your phone, with no account and no upload.</p>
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
              <h3>Journalists and researchers</h3>
              <p>Transcribe a confidential interview without handing the recording to anyone else&apos;s server.</p>
              <ul className="chips"><li>MP3</li><li>M4A</li><li>WAV</li><li>AAC</li><li>FLAC</li></ul>
            </article>
            <article className="cell cell-plain" data-r>
              <h3>Students</h3>
              <p>Capture a whole lecture in a hall with no signal, then search it before the exam.</p>
              <p className="find" aria-label="Example search for due process, with three matches in a lecture"><span className="find-q">due process</span><span className="mono find-n">3 matches</span></p>
            </article>
            <article className="cell cell-sand" data-r>
              <h3>Legal and healthcare</h3>
              <p>Client and patient audio stays on the phone, encrypted with AES-256, behind an optional app lock.</p>
              <p className="big-mono" aria-hidden="true">AES-256</p>
            </article>
            <article className="cell cell-sage" data-r>
              <h3>Creators</h3>
              <p>Make subtitles for your videos locally and drop them into your editor.</p>
              <pre className="mini" aria-label="Example of an SRT subtitle cue">{`1
00:00:04,000 --> 00:00:09,200
Before we start, this recording
stays on my phone.`}</pre>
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
                <li>Unlimited live dictation</li>
                <li>Tiny and Base models</li>
                <li>Import files up to 15 minutes</li>
                <li>One file at a time</li>
                <li>Export TXT and Markdown</li>
              </ul>
            </article>
            <article className="plan plan-pro" data-r>
              <h3>Pro</h3>
              <p className="plan-note">One-time purchase. Works offline after that.</p>
              <ul className="ticks">
                <li>Everything in Free</li>
                <li>Small and Medium models</li>
                <li>Import files of any length</li>
                <li>Queue several files at once</li>
                <li>Export SRT and VTT subtitles</li>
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
