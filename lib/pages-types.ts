import type { VisualName } from '@/components/FeatureVisual';

export type Section = 'features' | 'use-cases' | 'compare';

export type LandingPage = {
  section: Section;
  slug: string;
  /** Short name for cards, breadcrumbs and menus. */
  name: string;
  /** <title>, before the "| EchoLocal" suffix. Keep under about 60 characters with the suffix. */
  title: string;
  /** Meta description, about 140 to 160 characters. */
  description: string;
  eyebrow: string;
  h1: string;
  lede: string;
  visual: VisualName;
  visualAlt?: string;
  /** Two or three sentences that answer the page's main question on their own. Written for people
      who skim and for answer engines that quote a passage. */
  answer: string;
  facts?: [string, string][];
  blocks: { h2: string; paras?: string[]; bullets?: string[] }[];
  steps?: { howToName: string; items: { title: string; text: string }[] };
  table?: { caption: string; head: string[]; rows: string[][]; note?: string };
  faq: { q: string; a: string }[];
  related: string[];
  /** ISO date the facts on the page were last checked. */
  updated: string;
};
