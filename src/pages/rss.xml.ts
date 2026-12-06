import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { withBase } from '../utils/base';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro site URL is required to generate the RSS feed.');

  const posts = await getCollection('blog', ({ data }) => !data.draft);
  posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'RoboExplore 博客',
    description: '机器人、控制理论、强化学习与具身智能技术文章',
    site: new URL(withBase('/'), site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: new URL(withBase(`/blog/${post.id}/`), site).href,
    })),
    customData: '<language>zh-CN</language>',
  });
};
