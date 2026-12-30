import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { blog, site } from '@/config/site';
import { getPublishedPosts, postPath } from '@/utils/posts';

export const GET: APIRoute = async (context) => {
  if (!context.site) {
    throw new Error('The RSS feed needs `site` in astro.config.mjs.');
  }

  const posts = await getPublishedPosts();

  return rss({
    title: blog.feedTitle,
    description: blog.description,
    site: context.site,
    trailingSlash: false,
    customData: `<language>${site.locale}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: postPath(post),
    })),
  });
};
