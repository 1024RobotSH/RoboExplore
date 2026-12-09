import { getCollection, type CollectionEntry } from 'astro:content';
import { resources, topics } from '../data/site-data';

type TopicReference = {
  type: 'article' | 'resource';
  id: string;
};

export type TopicItem = {
  type: TopicReference['type'];
  title: string;
  description: string;
  href?: string;
  externalUrl?: string;
  example: boolean;
};

export type ResolvedTopic = Omit<(typeof topics)[number], 'sections'> & {
  sections: {
    id: string;
    title: string;
    description?: string;
    items: TopicItem[];
  }[];
};

export type ArticleTopicSection = {
  id: string;
  title: string;
  description?: string;
  items: {
    title: string;
    href: string;
    current: boolean;
  }[];
};

export type ArticleTopic = {
  id: string;
  title: string;
  sections: ArticleTopicSection[];
};

function resolveContentItem(
  reference: TopicReference,
  articles: CollectionEntry<'articles'>[],
): TopicItem {
  if (reference.type === 'article') {
    const article = articles.find((entry) => entry.id === reference.id);
    if (!article) throw new Error(`Topic references missing or unpublished article "${reference.id}".`);
    return {
      type: 'article',
      title: article.data.title,
      description: article.data.description,
      href: `/articles/${article.id}/`,
      example: article.data.example,
    };
  }

  const resource = resources.find((item) => item.id === reference.id);
  if (!resource) throw new Error(`Topic references missing resource "${reference.id}".`);
  return {
    type: 'resource',
    title: resource.name,
    description: resource.description,
    externalUrl: resource.url && !resource.example ? resource.url : undefined,
    example: resource.example,
  };
}

export async function resolvePublishedTopics(): Promise<ResolvedTopic[]> {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const resolvedReferences = new Set<string>();

  return topics.filter((topic) => !topic.draft).map((topic) => ({
    ...topic,
    sections: topic.sections.map((section) => ({
      ...section,
      items: section.items.map((reference) => {
        const key = `${topic.id}:${reference.type}:${reference.id}`;
        if (resolvedReferences.has(key)) {
          throw new Error(`Duplicate item "${reference.type}:${reference.id}" in topic "${topic.id}".`);
        }
        resolvedReferences.add(key);
        return resolveContentItem(reference, articles);
      }),
    })),
  }));
}

export function getTopicsForArticle(articleId: string, publishedTopics: ResolvedTopic[]): ArticleTopic[] {
  const currentHref = `/articles/${articleId}/`;

  return publishedTopics
    .filter((topic) => topic.sections.some((section) => (
      section.items.some((item) => item.type === 'article' && item.href === currentHref)
    )))
    .map((topic) => ({
      id: topic.id,
      title: topic.title,
      sections: topic.sections
        .map((section) => ({
          id: section.id,
          title: section.title,
          description: section.description,
          items: section.items
            .filter((item): item is TopicItem & { href: string } => (
              item.type === 'article' && Boolean(item.href)
            ))
            .map((item) => ({
              title: item.title,
              href: item.href,
              current: item.href === currentHref,
            })),
        }))
        .filter((section) => section.items.length > 0),
    }));
}
