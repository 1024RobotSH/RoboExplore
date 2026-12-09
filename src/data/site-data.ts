import { z } from 'astro/zod';
import taxonomyData from './taxonomy.json';
import resourceData from './resources.json';
import projectData from './projects.json';
import profileData from './profile.json';

const topicModules = import.meta.glob('./topics/*.json', { eager: true });
const topicData = Object.values(topicModules).map((module) => (module as { default: unknown }).default);

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const externalUrlSchema = z.url().refine(
  (value) => value.startsWith('http://') || value.startsWith('https://'),
  'URL must use HTTP or HTTPS',
);

const taxonomySchema = z.array(z.object({
  id: slugSchema,
  enLabel: z.string().min(1),
  zhLabel: z.string().min(1),
  slug: slugSchema,
  scope: z.enum(['articles', 'resources', 'both']),
  description: z.string().min(1),
}));

const parsedTaxonomy = taxonomySchema.parse(taxonomyData);
export const taxonomy = assertUniqueBy(
  assertUniqueBy(parsedTaxonomy, (category) => category.id, 'taxonomy id'),
  (category) => category.slug,
  'taxonomy slug',
);
const resourceCategories = new Set(
  taxonomy.filter((category) => category.scope !== 'articles').map((category) => category.id),
);

const resourceSchema = z.object({
  id: slugSchema,
  name: z.string().min(1),
  description: z.string().min(1),
  url: z.union([z.literal(''), externalUrlSchema]),
  category: slugSchema.refine((value) => resourceCategories.has(value), 'Unknown resource category'),
  tags: z.array(z.string().min(1)).default([]),
  type: z.string().min(1),
  language: z.string().min(1).optional(),
  isFree: z.boolean().optional(),
  official: z.boolean().optional(),
  featured: z.boolean().default(false),
  example: z.boolean().default(false),
});

const projectSchema = z.object({
  id: slugSchema,
  name: z.string().min(1),
  slug: slugSchema,
  summary: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(['Planned', 'In Progress', 'Prototype', 'Completed', 'Archived']),
  tags: z.array(z.string().min(1)).default([]),
  featured: z.boolean().default(false),
  example: z.boolean().default(false),
  githubUrl: externalUrlSchema.optional(),
  demoUrl: externalUrlSchema.optional(),
});

const profileSchema = z.object({
  name: z.string().min(1),
  bio: z.string().min(1),
  keywords: z.array(z.string().min(1)),
  links: z.array(z.object({
    platform: z.string().min(1),
    label: z.string().min(1),
    url: externalUrlSchema.nullable(),
    qrImage: z.string().startsWith('/').nullable().optional(),
  })),
});

const topicItemSchema = z.object({
  type: z.enum(['article', 'resource']),
  id: z.string().min(1),
});

const topicSectionSchema = z.object({
  id: slugSchema,
  title: z.string().min(1),
  description: z.string().min(1).optional(),
  items: z.array(topicItemSchema).min(1),
});

const topicBaseSchema = z.object({
  id: slugSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  draft: z.boolean().default(false),
  example: z.boolean().default(false),
});

const childTopicSchema = topicBaseSchema.extend({
  items: z.array(topicItemSchema).min(1),
}).strict();

const topicSchema = z.union([
  topicBaseSchema.extend({
    order: z.number().int().nonnegative(),
    sections: z.array(topicSectionSchema).min(1),
  }).strict(),
  topicBaseSchema.extend({
    order: z.number().int().nonnegative(),
    children: z.array(childTopicSchema).min(1),
  }).strict(),
]);

function assertUniqueBy<T>(items: T[], key: (item: T) => string, label: string): T[] {
  const seen = new Set<string>();
  for (const item of items) {
    const value = key(item);
    if (seen.has(value)) throw new Error(`Duplicate ${label}: "${value}".`);
    seen.add(value);
  }
  return items;
}

export const resources = assertUniqueBy(resourceSchema.array().parse(resourceData), (item) => item.id, 'resource id');
const parsedProjects = projectSchema.array().parse(projectData);
export const projects = assertUniqueBy(
  assertUniqueBy(parsedProjects, (item) => item.id, 'project id'),
  (item) => item.slug,
  'project slug',
);
export const profile = profileSchema.parse(profileData);
const parsedTopics = topicSchema.array().parse(topicData)
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
assertUniqueBy(parsedTopics, (topic) => topic.id, 'topic id');
assertUniqueBy(parsedTopics, (topic) => String(topic.order), 'topic order');
const validatedTopics = parsedTopics.map((topic) => {
  if ('sections' in topic) {
    assertUniqueBy(topic.sections, (section) => section.id, `section id in topic "${topic.id}"`);
  }
  if ('children' in topic && !topic.draft && !topic.children.some((child) => !child.draft)) {
    throw new Error(`Published topic collection "${topic.id}" must contain a published child topic.`);
  }
  return topic;
});
assertUniqueBy(
  validatedTopics.flatMap((topic) => 'children' in topic
    ? [topic.id, ...topic.children.map((child) => child.id)]
    : [topic.id]),
  (id) => id,
  'topic id',
);
export const topics = validatedTopics;
