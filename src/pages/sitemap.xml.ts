import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { projects } from '../data/site-data';
import { withBase } from '../utils/base';
import { slugify } from '../utils/slug';
import { getPublishedTopicPages, resolvePublishedTopics } from '../utils/topics';

const staticPages = [
  '/',
  '/topics/',
  '/blog/',
  '/resources/',
  '/projects/',
  '/about/',
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro site URL is required to generate the sitemap.');

  const blogPosts = await getCollection('blog', ({ data }) => !data.draft);
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const publishedTopics = await resolvePublishedTopics();
  const blogTags = [...new Set([
    ...blogPosts.flatMap((post) => post.data.tags),
    ...articles.flatMap((entry) => entry.data.tags),
  ].map((tag) => slugify(tag)))];
  const blogCategories = [...new Set(blogPosts.map((post) => post.data.category))];
  const pages: { path: string; lastmod?: Date }[] = [
    ...staticPages.map((path) => ({ path })),
    ...blogPosts.map((post) => ({
      path: `/blog/${post.id}/`,
      lastmod: post.data.updatedDate,
    })),
    ...articles.map((entry) => ({
      path: `/articles/${entry.id}/`,
      lastmod: entry.data.updatedDate,
    })),
    ...projects.map((project) => ({ path: `/projects/${project.slug}/` })),
    ...getPublishedTopicPages(publishedTopics).map(({ topic }) => ({ path: `/topics/${topic.id}/` })),
    ...blogCategories.map((category) => ({ path: `/blog/category/${category}/` })),
    ...blogTags.map((tag) => ({ path: `/tags/${encodeURIComponent(tag)}/` })),
  ];
  const uniquePages = [...new Map(pages.map((page) => [page.path, page])).values()];
  const urls = uniquePages.map((page) => {
    const loc = escapeXml(new URL(withBase(page.path), site).href);
    const lastmod = page.lastmod
      ? `<lastmod>${page.lastmod.toISOString().slice(0, 10)}</lastmod>`
      : '';
    return `  <url><loc>${loc}</loc>${lastmod}</url>`;
  }).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
