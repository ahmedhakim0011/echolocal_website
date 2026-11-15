import type { Metadata } from 'next';
import type { LandingPage, Section } from './pages-types';
import { featurePages } from '@/content/pages/features';
import { useCasePages } from '@/content/pages/use-cases';
import { comparePages } from '@/content/pages/compare';
import { posts } from './posts';

export const SECTION_NAMES: Record<Section, string> = {
  features: 'Features',
  'use-cases': 'Use cases',
  compare: 'Compare',
};

export const allPages: LandingPage[] = [...featurePages, ...useCasePages, ...comparePages];

export const pagesIn = (section: Section) => allPages.filter((p) => p.section === section);
export const getPage = (section: Section, slug: string) => allPages.find((p) => p.section === section && p.slug === slug);
export const pathOf = (p: Pick<LandingPage, 'section' | 'slug'>) => `/${p.section}/${p.slug}/`;

export function pageMetadata(page: LandingPage): Metadata {
  const path = pathOf(page);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: { type: 'website', title: page.title, description: page.description, url: path, images: ['/assets/brand/og.png'] },
  };
}

/** Turns a related-link path into a card. Accepts landing pages and blog posts. */
export function resolveLink(href: string) {
  const page = allPages.find((p) => pathOf(p) === href);
  if (page) return { href, name: page.name, blurb: page.description, tag: SECTION_NAMES[page.section] };
  const post = posts.find((p) => `/blog/${p.slug}/` === href);
  if (post) return { href, name: post.title, blurb: post.description, tag: 'Guide' };
  return undefined;
}
