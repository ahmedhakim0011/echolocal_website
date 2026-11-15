import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { allPages, pathOf } from '@/lib/pages';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/features/', '/use-cases/', '/compare/', '/blog/', '/support/', '/privacy/', '/terms/', '/licenses/'];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...allPages.map((p) => ({ url: `${site.url}${pathOf(p)}`, lastModified: p.updated })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date })),
  ];
}
