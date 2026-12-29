import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { renderMarkdown } from './markdown';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'writing');

export type Article = {
  /** Path segments under /writing, e.g. ["faith-journey", "sunday-truth"]. */
  slug: string[];
  /** Site path, e.g. "/writing/faith-journey/sunday-truth". */
  href: string;
  title: string;
  tagline: string;
  date: Date;
  /** Rendered HTML body. */
  html: string;
};

function listMarkdownFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listMarkdownFiles(full);
    return entry.name.endsWith('.md') ? [full] : [];
  });
}

function readArticle(file: string): Article {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const relative = path.relative(CONTENT_DIR, file).replace(/\.md$/, '');
  const slug = relative.split(path.sep);

  if (!data.title || !data.date) {
    throw new Error(`${file} needs "title" and "date" in its frontmatter`);
  }

  return {
    slug,
    href: `/writing/${slug.join('/')}`,
    title: String(data.title),
    tagline: data.tagline ? String(data.tagline) : '',
    date: new Date(data.date),
    html: renderMarkdown(content),
  };
}

/** All articles, newest first. */
export function getAllArticles(): Article[] {
  return listMarkdownFiles(CONTENT_DIR)
    .map(readArticle)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getArticle(slug: string[]): Article | undefined {
  return getAllArticles().find((a) => a.slug.join('/') === slug.join('/'));
}

/** e.g. "October 14, 2026". Uses UTC so the date never shifts by a day. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** ISO date for <time dateTime>, e.g. "2026-10-14". */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
