import Link from 'next/link';
import { Callout, Checklist, Compare, CueAnatomy } from '@/components/blog/visuals';
import { images } from '@/lib/images';
import type { PostMeta } from '@/lib/posts';

export const meta: PostMeta = {
  slug: 'srt-vs-vtt',
  title: 'SRT or VTT: which subtitle format should you use?',
  description: 'The real differences between SRT and WebVTT, when to choose each, and why automatic captions still need a human pass before you publish.',
  date: '2026-11-05',
  minutes: 5,
  tag: 'Creators',
  image: images.camera,
  sources: [
    { label: 'MDN: Web Video Text Tracks Format (WebVTT)', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API/Web_Video_Text_Tracks_Format' },
    { label: 'W3C Web Accessibility Initiative: Captions/Subtitles', url: 'https://www.w3.org/WAI/media/av/captions/' },
    { label: 'WebTranslateIt: SRT vs VTT', url: 'https://webtranslateit.com/learn/formats/srt-vs-vtt' },
  ],
};

export default function Post() {
  return (
    <>
      <p className="intro">The short answer: use WebVTT if the video plays in a browser, and SRT almost everywhere else. Both are plain text files, and the differences between them are small but strict.</p>

      <h2>The same cue in both formats</h2>
      <CueAnatomy />
      <p>According to MDN, the <code>WEBVTT</code> line is the only required part of a WebVTT file, and the file must be UTF-8. Timings can be written as <code>mm:ss.ttt</code> or <code>hh:mm:ss.ttt</code>, and the end time has to come after the start time. SRT numbers its cues and uses a comma before the milliseconds.</p>

      <h2>What WebVTT adds</h2>
      <p>SRT is close to bare text and timings. WebVTT was built for the web, so it can do more:</p>
      <Compare
        head={['', 'SRT', 'WebVTT']}
        rows={[
          ['Header', 'None', 'Required: WEBVTT'],
          ['Cue numbers', 'Used', 'Optional identifiers'],
          ['Milliseconds', 'Comma', 'Dot'],
          ['Positioning', 'Not standard', 'vertical, line, position, size, align'],
          ['Styling', 'Not standard', 'STYLE blocks using ::cue'],
          ['Plays in an HTML5 video track', 'Convert it first', 'Yes'],
          ['Best for', 'Widest compatibility', 'Playback in a browser'],
        ]}
      />
      <p>There are limits. MDN notes that <code>STYLE</code> blocks must come before any cues, and that they style appearance rather than position. Characters such as <code>&amp;</code> and <code>&lt;</code> need escaping in cue text, a detail that’s easy to miss if you edit files by hand.</p>

      <h2>Which one to choose</h2>
      <Checklist
        items={[
          <><strong>Importing into a video editor or uploading to a platform?</strong> Start with SRT, the most widely supported format. Check the tool’s help page if you’re unsure.</>,
          <><strong>Playing video on your own site?</strong> Use WebVTT in a <code>&lt;track&gt;</code> element.</>,
          <><strong>Need captions placed around on-screen text?</strong> Use WebVTT and its cue settings.</>,
          <><strong>Not sure?</strong> Keep both. It costs nothing, and you’ll have whichever one the next tool wants.</>,
        ]}
      />
      <Callout title="Don’t just rename the file" tone="sand">
        <p>Changing <code>.srt</code> to <code>.vtt</code> isn’t a conversion. The file still lacks the header and uses commas, so a browser can reject it. Export the right format, or convert it properly.</p>
      </Callout>

      <h2>Automatic captions still need a person</h2>
      <p>Captions aren’t only for people watching with the sound off. The W3C describes them as a text version of the speech and non-speech audio needed to understand a video, used by people who are Deaf and others who can’t hear the audio. In WCAG, captions on pre-recorded video with audio are required at Level A.</p>
      <p>The W3C is also clear that automatic captions don’t meet those needs unless they are confirmed to be fully accurate. So treat any automatic transcript as a first draft. Read it against the audio, fix names and technical terms, and add important sounds, such as [door slams] or [music stops], that a speech model may leave out.</p>

      <h2>Making both on your phone</h2>
      <p><Link href="/#demo">EchoLocal</Link> Pro exports SRT and VTT from the same transcript, and the work happens on your phone. Words you don’t change keep their timestamps as you edit, and tapping a word plays that moment, which makes the review pass quicker. You can see both formats in the demo on our home page.</p>
    </>
  );
}
