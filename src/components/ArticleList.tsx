import Link from 'next/link';
import { type Article, formatDate, isoDate } from '@/lib/content';

export default function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <>
      {articles.map((article) => (
        <p key={article.href}>
          <Link href={article.href}>{article.title}</Link>
          {article.tagline && <> - {article.tagline}</>}{' '}
          <time dateTime={isoDate(article.date)}>
            <em>{formatDate(article.date)}</em>
          </time>
        </p>
      ))}
    </>
  );
}
