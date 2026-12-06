import type { CollectionEntry } from 'astro:content';

type RelatedItem = {
  title: string;
  description: string;
  href: string;
  type: '博客' | '知识';
};

export function resolveRelatedContent(
  references: string[],
  blogPosts: CollectionEntry<'blog'>[],
  knowledgeEntries: CollectionEntry<'knowledge'>[],
): RelatedItem[] {
  const blogById = new Map(blogPosts.map((entry) => [entry.id, entry]));
  const knowledgeById = new Map(knowledgeEntries.map((entry) => [entry.id, entry]));
  const resolved: RelatedItem[] = [];

  for (const reference of references) {
    const separator = reference.indexOf(':');
    if (separator < 1) {
      throw new Error(`Invalid related content reference "${reference}". Use blog:slug or knowledge:slug.`);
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

    if (collection === 'knowledge') {
      const entry = knowledgeById.get(id);
      if (entry) {
        resolved.push({
          title: entry.data.title,
          description: entry.data.description,
          href: `/knowledge/${entry.id}/`,
          type: '知识',
        });
        continue;
      }
    }

    throw new Error(`Related content reference "${reference}" does not match a published entry.`);
  }

  return resolved;
}
