import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LandingTemplate } from '@/components/LandingTemplate';
import { getPage, pageMetadata, pagesIn } from '@/lib/pages';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => pagesIn('use-cases').map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage('use-cases', (await params).slug);
  return page ? pageMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const page = getPage('use-cases', (await params).slug);
  if (!page) notFound();
  return <LandingTemplate page={page} />;
}
