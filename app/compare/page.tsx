import type { Metadata } from 'next';
import { SectionIndex } from '@/components/LandingTemplate';
import { pagesIn } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'Compare EchoLocal With Other Transcription Apps',
  description: 'Honest comparisons between EchoLocal and other transcription apps, with the facts checked on each competitor’s own site and dated.',
  alternates: { canonical: '/compare/' },
};

export default function Index() {
  return <SectionIndex title="How EchoLocal compares" intro="Honest comparisons between EchoLocal and other transcription apps, with the facts checked on each competitor’s own site and dated." pages={pagesIn('compare')} />;
}
