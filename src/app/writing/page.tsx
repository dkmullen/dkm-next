import type { Metadata } from 'next';
import ArticleList from '@/components/ArticleList';
import { getAllArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Articles by Dennis Mullen, newest first.',
};

export default function WritingIndexPage() {
  return (
    <div className="link-section">
      <div className="headline center article-headline">
        <h1>Writing</h1>
        <p className="smaller">
          Also available as an{' '}
          <a href="/rss.xml">RSS feed</a>.
        </p>
      </div>
      <ArticleList articles={getAllArticles()} />
    </div>
  );
}
