import type { Metadata } from 'next';
import { SectionIndex } from '@/components/LandingTemplate';
import { pagesIn } from '@/lib/pages';

export const metadata: Metadata = {
  title: 'Use Cases: Interviews, Lectures and Meetings',
  description: 'How journalists, researchers, students and teams use EchoLocal to transcribe interviews, lectures and meetings privately on their phones.',
  alternates: { canonical: '/use-cases/' },
};

export default function Index() {
  return <SectionIndex title="Who uses EchoLocal, and how" intro="How journalists, researchers, students and teams use EchoLocal to transcribe interviews, lectures and meetings privately on their phones." pages={pagesIn('use-cases')} />;
}
