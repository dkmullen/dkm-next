import type { Metadata } from 'next';
import ArticleList from '@/components/ArticleList';
import { getTripPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'New Zealand',
  description: 'Daily notes from our trip to New Zealand, November and December 2026.',
  alternates: { canonical: '/travel/nz-trip' },
};

export default function NzTripIndexPage() {
  return (
    <div className="link-section">
      <div className="headline center article-headline">
        <h1>New Zealand</h1>
        <p className="smaller">Daily notes from our trip, November and December 2026.</p>
      </div>
      <ArticleList articles={getTripPosts()} />
    </div>
  );
}
