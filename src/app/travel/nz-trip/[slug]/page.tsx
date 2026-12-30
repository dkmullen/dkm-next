import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { formatDate, getTripPost, getTripPosts, isoDate } from '@/lib/content';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getTripPosts().map((post) => ({ slug: post.slug.join('/') }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getTripPost([slug]);
  if (!post) return {};
  return {
    title: post.title,
    alternates: { canonical: post.href },
    openGraph: { title: post.title, type: 'article', publishedTime: post.date.toISOString() },
  };
}

export default function NzTripPostPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<div className="article-wrapper" aria-busy="true" />}>
      <NzTripPostContent params={params} />
    </Suspense>
  );
}

async function NzTripPostContent({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getTripPost([slug]);
  if (!post) notFound();

  return (
    <>
      <div className="headline center article-headline">
        <h1>{post.title}</h1>
        <time dateTime={isoDate(post.date)} className="smaller">
          {formatDate(post.date)}
        </time>
        <hr />
      </div>
      <article className="article-wrapper" dangerouslySetInnerHTML={{ __html: post.html }} />
      <p className="smaller">
        <Link href="/travel/nz-trip">All New Zealand posts</Link>
      </p>
    </>
  );
}
