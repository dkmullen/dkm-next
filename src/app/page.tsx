import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import ArticleList from '@/components/ArticleList';
import RandomQuote from '@/components/RandomQuote';
import { getAllArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Dennis Mullen',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const articles = getAllArticles();

  return (
    <div className="front-page-content">
      <div className="headline">
        <h1>Dennis Mullen</h1>
        <p className="smaller">East Tennessee, USA</p>
      </div>

      <Suspense fallback={<div id="random-quote">Random quote on the way...</div>}>
        <RandomQuote />
      </Suspense>

      <hr style={{ marginTop: '2em' }} />
      <div className="link-section" style={{ marginBottom: '100px' }}>
        <div className="headline center article-headline">
          <div className="headline">
            <h2>Writing</h2>
            <p className="smaller">
              A few of my thoughts, most of which are also online at{' '}
              <a href="https://medium.com/@dkmullen_74695" target="_blank" rel="noopener noreferrer">
                Medium
              </a>
              .
            </p>
          </div>
        </div>

        <ArticleList articles={articles} />
        <p className="smaller">
          <Link href="/writing">All writing</Link>
        </p>

        <hr />
        <h2>Misc</h2>
        <p>
          <a
            href="https://medium.com/@dkmullen_74695/do-we-ask-too-much-from-work-5443e7ef6e03?sk=8faf0b88f6b73ace8bf2e6245631abe1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Do we ask too much from work?
          </a>
        </p>
        <p>
          <a
            href="https://medium.com/@dkmullen_74695/facing-unendurable-truths-e7a3fdf01012?sk=07a1c8bf1caee748c07e6aaf0ea76702"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facing unendurable truths
          </a>
        </p>
      </div>
    </div>
  );
}
