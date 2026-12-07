import type { CollectionEntry } from 'astro:content';

type RelatedItem = {
  title: string;
  description: string;
  href: string;
  type: '博客' | '专题文章';
};

export function resolveRelatedContent(
  references: string[],
  blogPosts: CollectionEntry<'blog'>[],
  articles: CollectionEntry<'articles'>[],
): RelatedItem[] {
  const blogById = new Map(blogPosts.map((entry) => [entry.id, entry]));
  const articleById = new Map(articles.map((entry) => [entry.id, entry]));
  const resolved: RelatedItem[] = [];

  for (const reference of references) {
    const separator = reference.indexOf(':');
    if (separator < 1) {
      throw new Error(`Invalid related content reference "${reference}". Use blog:slug or article:slug.`);
    }

    const collection = reference.slice(0, separator);
    const id = reference.slice(separator + 1);
    if (collection === 'blog') {
      const entry = blogById.get(id);
      if (entry) {
        resolved.push({
          title: entry.data.title,
          description: entry.data.description,
          href: `/blog/${entry.id}/`,
          type: '博客',
        });
        continue;
      }
    }

    if (collection === 'article') {
      const entry = articleById.get(id);
      if (entry) {
        resolved.push({
          title: entry.data.title,
          description: entry.data.description,
          href: `/articles/${entry.id}/`,
          type: '专题文章',
        });
        continue;
      }
    }

    throw new Error(`Related content reference "${reference}" does not match a published entry.`);
  }

  return resolved;
}
