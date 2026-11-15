import Link from 'next/link';
import { Callout, Checklist, PhoneSteps, Photo } from '@/components/blog/visuals';
import { images } from '@/lib/images';
import type { PostMeta } from '@/lib/posts';

export const meta: PostMeta = {
  slug: 'record-and-search-a-lecture-offline',
  title: 'How to record a lecture with no signal and search it before the exam',
  description: 'A simple workflow for turning a whole lecture into searchable notes on your phone, including in the basement hall with no reception.',
  date: '2026-11-05',
  minutes: 4,
  tag: 'Students',
  image: images.lecture,
  sources: [
    { label: 'EchoLocal: features and plans', url: '/#pricing' },
  ],
};

export default function Post() {
  return (
    <>
      <p className="intro">You remember the professor saying something about due process. You don’t remember when, and the recording is 90 minutes long. A searchable transcript turns that into a ten-second problem.</p>

      <h2>Before the lecture</h2>
      <Checklist
        items={[
          <><strong>Ask first.</strong> Many universities and lecturers have rules on recording, and the law varies by place. Check the course policy or ask the lecturer. If your university offers accessibility arrangements, those may cover recording too.</>,
          <><strong>Choose your model on Wi-Fi.</strong> Tiny is already installed. If you want Base, download it before you leave, as that’s the one step that needs a connection.</>,
          <><strong>Charge your phone.</strong> Transcribing on the device takes real processing, so start with a healthy battery and keep a charger or power bank nearby.</>,
          <><strong>Run a test.</strong> Record a minute in your own language and check that the result is useful for you.</>,
        ]}
      />

      <h2>No signal is fine</h2>
      <p>Basement halls and old stone buildings often have poor reception. It doesn’t matter here, because the speech model runs on your phone. You can turn on airplane mode, which also stops notifications from interrupting you.</p>
      <Photo image={images.airplane} caption="Airplane mode: useful in a lecture hall as well as at 35,000 feet." />

      <h2>From the hall to your revision notes</h2>
      <PhoneSteps
        steps={[
          { screen: 'record', alt: 'The EchoLocal record screen with a large record button.', title: 'Record', text: 'Start dictation and put the phone on the desk, as close to the speaker as you can. Recording can continue with the screen locked. On Android you’ll see a notification while it runs.' },
          { screen: 'library', alt: 'The transcript library listing saved recordings with dates and durations.', title: 'Find it', text: 'Each recording lands in your library with its date and duration. Rename it straight away, for example “Constitutional Law, week 6”, while you still remember which one it was.' },
          { screen: 'editor', alt: 'The editor showing a transcript with timestamps above each block, and playback controls.', title: 'Search and listen', text: 'Search across every transcript for a term, then tap a word to hear that moment. The audio settles what the text got wrong, which matters most for names and technical terms.' },
        ]}
      />

      <Callout title="Files recorded elsewhere" tone="sage">
        <p>You can also import audio and video files, such as a recording or lecture video your lecturer shared. The free plan handles imported files up to 15 minutes, and Pro has no length limit. Live dictation is unlimited on both.</p>
      </Callout>

      <h2>Turning a transcript into revision</h2>
      <p>A transcript is raw material, and reading all of it back is rarely the best use of your time. Try this instead:</p>
      <Checklist
        items={[
          <><strong>Search for what the exam covers.</strong> Work from the syllabus or past papers and look up each term.</>,
          <><strong>Rewrite it in your own words.</strong> Summarizing the passage yourself does more for your memory than rereading it.</>,
          <><strong>Check anything you’ll rely on.</strong> A transcript can mishear a date, a name or a number. Compare it with the audio and your textbook.</>,
          <><strong>Export what you want to keep.</strong> There’s no cloud copy, so if you lose the phone your library goes with it. Export the important transcripts as TXT or Markdown, and put them with your notes.</>,
        ]}
      />
      <p>Two newer features help here too: tap <strong>Mark this moment</strong> during the lecture to bookmark it, and ask for an <Link href="/features/ai-meeting-notes/">on-device summary</Link> afterwards. More in our <Link href="/use-cases/lecture-transcription/">guide to lecture transcription</Link>.</p>
      <p><Link href="/">EchoLocal</Link> handles all of this on the free plan, with no account and no upload. It works in 19 languages, and accuracy varies by language, voice and room, so try it on a short recording before you rely on it for a whole term.</p>
    </>
  );
}
