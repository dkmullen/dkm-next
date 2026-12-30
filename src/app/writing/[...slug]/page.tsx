import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { formatDate, getAllArticles, getArticle, isoDate } from '@/lib/content';

type Params = { slug: string[] };

export function generateStaticParams(): Params[] {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.tagline || undefined,
    alternates: { canonical: article.href },
    openGraph: { title: article.title, description: article.tagline || undefined, type: 'article', publishedTime: article.date.toISOString() },
  };
}

export default function ArticlePage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<div className="article-wrapper" aria-busy="true" />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <div className="headline center article-headline">
        <h1>{article.title}</h1>
        {article.tagline && <p className="tagline">{article.tagline}</p>}
        <time dateTime={isoDate(article.date)} className="smaller">
          {formatDate(article.date)}
        </time>
        <hr />
      </div>
      <article className="article-wrapper" dangerouslySetInnerHTML={{ __html: article.html }} />
    </>
  );
}
