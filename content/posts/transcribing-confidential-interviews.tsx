import Link from 'next/link';
import { Callout, Checklist, Compare, RiskLadder } from '@/components/blog/visuals';
import { images } from '@/lib/images';
import type { PostMeta } from '@/lib/posts';

export const meta: PostMeta = {
  slug: 'transcribing-confidential-interviews',
  title: 'Transcribing confidential interviews: a practical guide for reporters',
  description: 'How to match your transcription tool to the risk to your source, plus a workflow that keeps sensitive audio off other people’s servers.',
  date: '2026-11-05',
  minutes: 6,
  tag: 'Journalism',
  image: images.recorder,
  sources: [
    { label: 'Freedom of the Press Foundation: How secure are journalists’ favorite transcription tools?', url: 'https://freedom.press/digisec/blog/how-secure-are-journalists-favorite-transcription-tools/' },
    { label: 'Freedom of the Press Foundation: The 2026 journalist’s digital security checklist', url: 'https://freedom.press/digisec/blog/journalists-digital-security-checklist/' },
  ],
};

export default function Post() {
  return (
    <>
      <p className="intro">A microcassette recorder had one security feature that reporters rarely think about: the tape stayed in your pocket. Automatic transcription saves hours, but it can quietly put a copy of the recording somewhere else.</p>

      <h2>Start with the source, not the software</h2>
      <p>The Freedom of the Press Foundation’s review of popular transcription tools gives blunt advice: if audio in the wrong hands could put people at risk, avoid transcription services. So the first question is about the person speaking, and how badly a leak could hurt them.</p>
      <RiskLadder />

      <h2>What changes when you stay local</h2>
      <p>Transcribing on your own device removes one party from the chain. It doesn’t remove every risk, and it’s worth being clear about which ones stay.</p>
      <Compare
        head={['Risk', 'Cloud service', 'On-device']}
        rows={[
          ['Provider staff or vendors reach the file', 'Possible, subject to policy', 'No provider copy'],
          ['A legal demand reaches the provider', 'Possible', 'Nothing for them to hand over'],
          ['A breach at the provider', 'Your file may be included', 'Your file isn’t there'],
          ['Your phone is seized or stolen', 'Depends on your account security', 'Still a risk, so use a strong passcode'],
          ['You export or share the file', 'Your responsibility', 'Your responsibility'],
        ]}
      />

      <h2>A workflow for a sensitive interview</h2>
      <Checklist
        items={[
          <><strong>Prepare before you leave.</strong> Download the model you want while you have a connection. After that, you don’t need one.</>,
          <><strong>Lock the phone down.</strong> Set a strong device passcode and turn on the app lock. Consider airplane mode so you can see that nothing is connected.</>,
          <><strong>Tell your source how it works.</strong> Say where the recording will live and who can reach it. Check the recording consent rules where you both are.</>,
          <><strong>Check quotes against the audio.</strong> Automatic transcripts make mistakes, and the mistakes can read smoothly. Tap the word and listen before you quote anyone.</>,
          <><strong>Treat exports as a new copy.</strong> A file you export leaves the encrypted library, so it needs its own protection and its own place in your retention plan.</>,
          <><strong>Decide when to delete.</strong> Agree this with your editor, and delete the recording and transcript when that time comes.</>,
        ]}
      />

      <Callout title="What on-device can’t protect against" tone="sand">
        <p>Local transcription doesn’t help if your phone is compromised, unlocked and taken, or backed up somewhere you didn’t expect. It doesn’t protect your source’s metadata either, such as call logs or location history. For people at real risk, talk to your newsroom’s security team first. The Freedom of the Press Foundation’s <a href="https://freedom.press/digisec/blog/journalists-digital-security-checklist/" rel="noreferrer">security checklist</a> is a good next read.</p>
      </Callout>

      <h2>If you do use a cloud service</h2>
      <p>The same review has practical advice for lower-risk work. Use a long, unique password from a password manager, and turn on two-factor authentication if the service offers it. Limit who can reach the data, and delete transcripts from the service once you’ve safely downloaded them.</p>

      <h2>Your local options</h2>
      <p>EchoLocal isn’t the only way to stay on-device. The foundation also points to running OpenAI’s Whisper yourself, Google Recorder on Pixel phones and the on-device transcription in iPhone Voice Memos. These differ in languages, export formats and how much setup they need, so try a few on recordings you don’t mind losing.</p>
      <p><Link href="/">EchoLocal</Link> runs on iPhone and Android, supports 19 languages and keeps a timestamp on every word, so checking a quote takes one tap. It has no accuracy guarantee, and no tool should be your only check. Try your own audio on the free models first.</p>
    </>
  );
}
