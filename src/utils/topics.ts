import { getCollection, type CollectionEntry } from 'astro:content';
import { resources, topics } from '../data/site-data';

type TopicReference = {
  type: 'article' | 'resource';
  id: string;
};

type TopicSectionInput = {
  id: string;
  title: string;
  description?: string;
  items: TopicReference[];
};

type TopicIdentity = {
  id: string;
  title: string;
  description: string;
  draft: boolean;
  example: boolean;
};

type LeafTopicInput = TopicIdentity & ({ sections: TopicSectionInput[] } | { items: TopicReference[] });

export type TopicItem = {
  type: TopicReference['type'];
  title: string;
  description: string;
  href?: string;
  externalUrl?: string;
  example: boolean;
};

export type ResolvedTopicSection = {
  id: string;
  title: string;
  description?: string;
  items: TopicItem[];
};

export type ResolvedSectionTopic = TopicIdentity & {
  sections: ResolvedTopicSection[];
};

export type ResolvedItemTopic = TopicIdentity & {
  items: TopicItem[];
};

export type ResolvedLeafTopic = ResolvedSectionTopic | ResolvedItemTopic;

export type ResolvedTopicCollection = TopicIdentity & {
  children: ResolvedItemTopic[];
};

export type ResolvedTopic = ResolvedLeafTopic | ResolvedTopicCollection;

export type PublishedTopicPage = {
  topic: ResolvedTopic;
  parent?: {
    id: string;
    title: string;
  };
};

export type ArticleTopicItem = {
  title: string;
  href: string;
  current: boolean;
};

export type ArticleTopicSection = {
  id: string;
  title: string;
  description?: string;
  items: ArticleTopicItem[];
};

export type ArticleTopic = {
  id: string;
  title: string;
  parent?: {
    id: string;
    title: string;
  };
  items: ArticleTopicItem[];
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

function resolveReferences(
  topicId: string,
  references: TopicReference[],
  articles: CollectionEntry<'articles'>[],
  resolvedReferences: Set<string>,
): TopicItem[] {
  return references.map((reference) => {
    const key = `${topicId}:${reference.type}:${reference.id}`;
    if (resolvedReferences.has(key)) {
      throw new Error(`Duplicate item "${reference.type}:${reference.id}" in topic "${topicId}".`);
    }
    resolvedReferences.add(key);
    return resolveContentItem(reference, articles);
  });
}

function resolveLeafTopic(
  topic: LeafTopicInput,
  articles: CollectionEntry<'articles'>[],
  resolvedReferences: Set<string>,
): ResolvedLeafTopic {
  const identity = {
    id: topic.id,
    title: topic.title,
    description: topic.description,
    draft: topic.draft,
    example: topic.example,
  };

  if ('items' in topic) {
    return {
      ...identity,
      items: resolveReferences(topic.id, topic.items, articles, resolvedReferences),
    };
  }

  return {
    ...identity,
    sections: topic.sections.map((section) => ({
      id: section.id,
      title: section.title,
      description: section.description,
      items: resolveReferences(topic.id, section.items, articles, resolvedReferences),
    })),
  };
}

export async function resolvePublishedTopics(): Promise<ResolvedTopic[]> {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const resolvedReferences = new Set<string>();

  return topics.filter((topic) => !topic.draft).map((topic): ResolvedTopic => {
    if ('children' in topic) {
      return {
        id: topic.id,
        title: topic.title,
        description: topic.description,
        draft: topic.draft,
        example: topic.example,
        children: topic.children
          .filter((child) => !child.draft)
          .map((child) => resolveLeafTopic(child, articles, resolvedReferences) as ResolvedItemTopic),
      };
    }
    return resolveLeafTopic(topic, articles, resolvedReferences);
  });
}

export function getPublishedTopicPages(publishedTopics: ResolvedTopic[]): PublishedTopicPage[] {
  return publishedTopics.flatMap((topic): PublishedTopicPage[] => {
    if (!('children' in topic)) return [{ topic }];
    const parent = { id: topic.id, title: topic.title };
    return [
      { topic },
      ...topic.children.map((child) => ({ topic: child, parent })),
    ];
  });
}

export function getTopicsForArticle(articleId: string, publishedTopics: ResolvedTopic[]): ArticleTopic[] {
  const currentHref = `/articles/${articleId}/`;
  const isCurrentArticle = (item: TopicItem) => item.type === 'article' && item.href === currentHref;
  const toArticleItem = (item: TopicItem & { href: string }): ArticleTopicItem => ({
    title: item.title,
    href: item.href,
    current: item.href === currentHref,
  });
  const hasArticleHref = (item: TopicItem): item is TopicItem & { href: string } => (
    item.type === 'article' && Boolean(item.href)
  );

  return getPublishedTopicPages(publishedTopics).flatMap(({ topic, parent }): ArticleTopic[] => {
    if ('children' in topic) return [];

    if ('items' in topic) {
      if (!topic.items.some(isCurrentArticle)) return [];
      return [{
        id: topic.id,
        title: topic.title,
        parent,
        items: topic.items.filter(hasArticleHref).map(toArticleItem),
        sections: [],
      }];
    }

    if (!topic.sections.some((section) => section.items.some(isCurrentArticle))) return [];
    return [{
      id: topic.id,
      title: topic.title,
      parent,
      items: [],
      sections: topic.sections
        .map((section) => ({
          id: section.id,
          title: section.title,
          description: section.description,
          items: section.items.filter(hasArticleHref).map(toArticleItem),
        }))
        .filter((section) => section.items.length > 0),
    }];
  });
}
