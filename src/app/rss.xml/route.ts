import { Feed } from 'feed';
import { getAllArticles } from '@/lib/content';
import { SITE_URL } from '@/lib/config';

export function GET() {
  const feed = new Feed({
    title: 'Dennis Mullen - Writing',
    description: 'Articles by Dennis Mullen',
    id: `${SITE_URL}/writing/`,
    link: `${SITE_URL}/writing/`,
    language: 'en-us',
    copyright: '',
  });

  for (const article of getAllArticles()) {
    feed.addItem({
      title: article.title,
      // Keep the old .html URLs as IDs so feed readers don't show every post as new.
      id: `${SITE_URL}/writing/${article.slug.join('/')}.html`,
      link: `${SITE_URL}${article.href}`,
      description: article.tagline,
      date: article.date,
      content: article.html,
    });
  }

  return new Response(feed.rss2(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
