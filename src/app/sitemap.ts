import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { getAllArticles, getTripPosts } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['/', '/writing', '/books', '/favorite-things', '/other-favorites', '/contact'];
  return [
    ...staticPages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...getAllArticles().map((article) => ({
      url: `${SITE_URL}${article.href}`,
      lastModified: article.date,
    })),
    { url: `${SITE_URL}/travel/nz-trip` },
    ...getTripPosts().map((post) => ({
      url: `${SITE_URL}${post.href}`,
      lastModified: post.date,
    })),
  ];
}
