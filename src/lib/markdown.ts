import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeStringify from 'rehype-stringify';
import rehypeFigures from './rehype-figures';

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeFigures)
  .use(rehypeSlug)
  .use(rehypeExternalLinks, {
    target: '_blank',
    rel: ['noopener', 'noreferrer'],
  })
  .use(rehypeStringify);

/** Render Markdown to an HTML string. Content is authored by the site owner. */
export function renderMarkdown(markdown: string): string {
  return String(processor.processSync(markdown));
}

/** Render a single line of Markdown without the wrapping <p> tag. */
export function renderInline(markdown: string): string {
  return renderMarkdown(markdown)
    .replace(/^<p>/, '')
    .replace(/<\/p>\n?$/, '');
}
