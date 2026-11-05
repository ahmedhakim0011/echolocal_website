import Link from 'next/link';
import { Callout, Checklist, Compare, ModelCards, ModelChart } from '@/components/blog/visuals';
import { images } from '@/lib/images';
import type { PostMeta } from '@/lib/posts';

export const meta: PostMeta = {
  slug: 'whisper-models-tiny-base-small-medium',
  title: 'Tiny, Base, Small or Medium: choosing a Whisper model for your phone',
  description: 'What the four Whisper model sizes cost in storage and memory, how they compare on speed, and a ten-minute test to find the right one for your audio.',
  date: '2026-11-05',
  minutes: 5,
  tag: 'Guides',
  image: images.studio,
  sources: [
    { label: 'whisper.cpp README: memory usage table', url: 'https://github.com/ggml-org/whisper.cpp' },
    { label: 'OpenAI Whisper README: available models and languages', url: 'https://github.com/openai/whisper' },
  ],
};

export default function Post() {
  return (
    <>
      <p className="intro">Whisper is OpenAI’s open speech recognition model, released under the MIT license. It comes in several sizes, and on a phone the size you pick decides how much storage it takes, how much memory it needs and how long you wait.</p>

      <h2>The file is only part of the cost</h2>
      <p>The download size is the number everyone sees, but a model also needs working memory while it runs. EchoLocal uses whisper.cpp, a C/C++ port of Whisper built to run efficiently on ordinary hardware. Its figures show the gap clearly.</p>
      <ModelChart />
      <p>Memory is usually what rules a model out. Your phone may have room for a 1.5 GB file and still struggle to spare about 2.1 GB of memory alongside everything else it’s doing. That’s why EchoLocal marks a model “Not recommended” when it looks too large for your phone, and tells you why.</p>

      <h2>Bigger is slower</h2>
      <p>OpenAI publishes rough speed figures alongside each model’s size. Treat the ratios as a guide to the trend only. They were measured on a data center GPU transcribing English, so your phone’s real speed will be different.</p>
      <Compare
        head={['Model', 'Parameters', 'Speed compared with Large']}
        rows={[
          ['Tiny', '39 million', 'About 10x'],
          ['Base', '74 million', 'About 7x'],
          ['Small', '244 million', 'About 4x'],
          ['Medium', '769 million', 'About 2x'],
        ]}
      />

      <h2>Where each one fits</h2>
      <ModelCards />
      <Callout title="Why we don’t publish one accuracy number">
        <p>You’ll find accuracy percentages for these models online, but they come from particular test sets, often clean English speech. They may tell you little about a noisy café, a strong accent or a language other than English. Larger models are generally more accurate, and your own audio is the test that matters.</p>
      </Callout>

      <h2>A ten-minute test</h2>
      <Checklist
        items={[
          <><strong>Pick a hard clip.</strong> Choose two or three minutes of the kind of audio you actually record, including the noise and the names.</>,
          <><strong>Run it on Tiny.</strong> It’s already installed. Time it and note what it gets wrong.</>,
          <><strong>Run it on Base.</strong> It’s free too. If the errors now don’t matter to you, stop here.</>,
          <><strong>Consider Small or Medium if errors still cost you time.</strong> These are part of Pro. Compare the time they’d save in editing with the longer wait.</>,
        ]}
      />
      <p>Try it in your own language too. Accuracy varies by language, voice and model, so a result in English may not carry over to Urdu or Korean.</p>
      <p>You can compare the models and see their sizes in <Link href="/#how">EchoLocal</Link>. Tiny and Base are free, and models you’ve downloaded keep working without a connection.</p>
    </>
  );
}
