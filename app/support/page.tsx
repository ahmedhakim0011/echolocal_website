import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactEmail } from '@/components/Chrome';
import { Icon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help with EchoLocal: models, purchases, accuracy, exports, and how to contact us.',
  alternates: { canonical: '/support/' },
};

const HELP = [
  {
    group: 'Getting started',
    items: [
      { q: 'Which phones are supported?', a: 'iPhones on iOS 16.4 or later and Android phones on Android 10 or later. The app also runs on iPad.' },
      { q: 'Do I need an internet connection?', a: 'Only to download an optional model (a larger speech model, the 29 MB speaker models or the 1.1 GB summary model), or to buy or restore Pro. Recording, transcribing, captions, speaker labels, summaries, translation, searching, editing and exporting all work offline. The Tiny model comes installed.' },
      { q: 'Why does the app ask for the microphone?', a: 'It needs the microphone to record and transcribe you live. Audio stays on your phone. If you declined, you can turn access back on in your phone’s Settings, and you can still import files without it.' },
    ],
  },
  {
    group: 'Models and accuracy',
    items: [
      { q: 'A model says "Not recommended". What does that mean?', a: 'The model looks too large for your phone’s memory, and the app says why. Use a smaller model for reliable results.' },
      { q: 'My model download failed.', a: 'Check your connection and free storage space, then try again. The sizes are 142 MB for Base, 466 MB for Small and 1.5 GB for Medium.' },
      { q: 'Why don’t I see the summary option?', a: 'Summaries need Apple Intelligence on iOS 26, or a phone with about 6 GB of memory or more for the downloadable open model. On other phones the option is hidden. On iPhone, Apple Intelligence must be turned on in Settings and may need time to finish setting up.' },
      { q: 'Speaker labels are wrong. What can I do?', a: 'Tell EchoLocal how many people speak, then run Label speakers again. Similar voices and people talking over each other are harder. You can rename a speaker or move any passage to a different speaker in the editor.' },
      { q: 'How can I get better accuracy?', a: 'Record close to the speaker with as little background noise as you can, choose the language yourself if detection gets it wrong, add names and jargon to Custom words, and try a larger model. Larger models are more accurate, and results vary by language and voice.' },
    ],
  },
  {
    group: 'Pro and purchases',
    items: [
      { q: 'How do I restore Pro on a new phone?', a: 'Open the upgrade sheet in the app and choose restore while you’re connected and signed in to the same Apple or Google account you bought it with.' },
      { q: 'How do I get a refund?', a: 'Apple and Google handle payments and refunds, so ask through the store you bought from. We can’t see or change your payment.' },
    ],
  },
  {
    group: 'Your data',
    items: [
      { q: 'Can you recover my transcripts?', a: 'No. We never have a copy, so there is nothing we can restore. Export anything you want to keep somewhere else.' },
      { q: 'Why can’t I open my library after restoring a backup?', a: 'The encryption keys stay on the original device, so a restored library can’t be decrypted. The app explains this and offers to start again. Exported files aren’t affected.' },
      { q: 'How do I delete my data?', a: 'Delete a transcript in the app, or uninstall the app to remove its library. We hold nothing, so you don’t need to send us a request.' },
    ],
  },
];

export default function Support() {
  return (
    <div className="page wrap">
      <header className="page-head">
        <h1 className="page-title">How can we help?</h1>
        <p className="sub">Answers to the most common questions. If you’re still stuck, email us.</p>
      </header>
      <div className="support-grid">
        <div>
          {HELP.map((section) => (
            <section className="support-group" key={section.group}>
              <h2>{section.group}</h2>
              <div className="faq-list">
                {section.items.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}<Icon name="plus" /></summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="contact-card">
          <h2>Contact us</h2>
          <p><ContactEmail /></p>
          <p>Tell us your phone model, system version and app version, and what you expected to happen.</p>
          <p className="contact-warn"><strong>Please don’t send recordings or transcripts</strong> unless you’re comfortable sharing them. We never need your private audio to help you.</p>
          <p className="contact-links"><Link href="/privacy/">Privacy policy</Link> <Link href="/terms/">Terms of use</Link></p>
        </aside>
      </div>
    </div>
  );
}
