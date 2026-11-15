import type { Metadata } from 'next';
import { SectionIndex } from '@/components/LandingTemplate';
import { pagesIn } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'Features: Transcription, Captions, Summaries',
  description: 'Everything EchoLocal does on your phone: offline transcription, live captions, video and voice memo import, speaker labels, summaries, translation and subtitles.',
  alternates: { canonical: '/features/' },
};

export default function Index() {
  return <SectionIndex title="What EchoLocal can do" intro="Everything EchoLocal does on your phone: offline transcription, live captions, video and voice memo import, speaker labels, summaries, translation and subtitles." pages={pagesIn('features')} />;
}
