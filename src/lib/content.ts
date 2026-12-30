import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { renderMarkdown } from './markdown';

export type Article = {
  /** Path segments under the collection's URL base, e.g. ["faith-journey", "sunday-truth"]. */
  slug: string[];
  /** Site path, e.g. "/writing/faith-journey/sunday-truth". */
  href: string;
  title: string;
  tagline: string;
  date: Date;
  /** Rendered HTML body. */
  html: string;
};

type Collection = {
  dir: string;
  /** URL prefix for entries, e.g. "/writing". */
  base: string;
  /** Rewrite "./dec2.md" style links to site paths. Only the trip posts use them. */
  rewriteMdLinks: boolean;
};

const WRITING: Collection = {
  dir: path.join(process.cwd(), 'content', 'writing'),
  base: '/writing',
  rewriteMdLinks: false,
};

const NZ_TRIP: Collection = {
  dir: path.join(process.cwd(), 'content', 'nz-trip'),
  base: '/travel/nz-trip',
  rewriteMdLinks: true,
};

function listMarkdownFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listMarkdownFiles(full);
    return entry.name.endsWith('.md') ? [full] : [];
  });
}

function readEntry(file: string, collection: Collection): Article {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const relative = path.relative(collection.dir, file).replace(/\.md$/, '');
  const slug = relative.split(path.sep);

  if (!data.title || !data.date) {
    throw new Error(`${file} needs "title" and "date" in its frontmatter`);
  }

  const body = collection.rewriteMdLinks
    ? content.replace(/\]\(\.\/([\w-]+)\.md\)/g, `](${collection.base}/$1)`)
    : content;

  return {
    slug,
    href: `${collection.base}/${slug.join('/')}`,
    title: String(data.title),
    tagline: data.tagline ? String(data.tagline) : '',
    date: new Date(data.date),
    html: renderMarkdown(body),
  };
}

/** All entries in a collection, newest first. */
function loadCollection(collection: Collection): Article[] {
  return listMarkdownFiles(collection.dir)
    .map((file) => readEntry(file, collection))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** All articles, newest first. */
export function getAllArticles(): Article[] {
  return loadCollection(WRITING);
}

export function getArticle(slug: string[]): Article | undefined {
  return getAllArticles().find((a) => a.slug.join('/') === slug.join('/'));
}

/** NZ trip posts, oldest first (the order of the trip). */
export function getTripPosts(): Article[] {
  return loadCollection(NZ_TRIP).reverse();
}

export function getTripPost(slug: string[]): Article | undefined {
  return getTripPosts().find((a) => a.slug.join('/') === slug.join('/'));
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
