import { getImageProps } from 'next/image';
import imageSizes from './image-sizes.json';

/*
 * Turns a paragraph that holds only a local image into a <figure>:
 *
 *   ![Kingston, TN from the air](/assets/images/nz-trip/kingston.jpeg)
 *
 * becomes a figure whose image links to the full-size file and whose caption
 * is the alt text. A title overrides the caption, and an empty title
 * ("") hides it.
 *
 * Next's optimizer supplies the srcset, and the real pixel size is read from
 * public/ so the browser reserves the right space before the image loads.
 */

type Props = Record<string, unknown>;
type Text = { type: 'text'; value: string };
type Element = { type: 'element'; tagName: string; properties: Props; children: Node[] };
type Root = { type: string; children: Node[] };
type Node = Element | Text | Root;

const SIZES = '(max-width: 889px) 90vw, 800px';

function isElement(node: Node | undefined): node is Element {
  return node?.type === 'element';
}

/** The image if this paragraph holds nothing but one local image. */
function loneLocalImage(p: Element): Element | undefined {
  const meaningful = p.children.filter(
    (child) => !(child.type === 'text' && (child as Text).value.trim() === ''),
  );
  if (meaningful.length !== 1 || !isElement(meaningful[0])) return undefined;
  const img = meaningful[0];
  if (img.tagName !== 'img') return undefined;
  const src = img.properties.src;
  return typeof src === 'string' && src.startsWith('/assets/') ? img : undefined;
}

/** Sizes come from src/lib/image-sizes.json, made by scripts/image-sizes.mjs. */
function readDimensions(src: string): { width: number; height: number } {
  const size = (imageSizes as Record<string, { width: number; height: number }>)[src];
  if (!size) {
    throw new Error(
      `No size for public${src}. Add the photo, then run "npm run image-sizes".`,
    );
  }
  return size;
}

function text(value: string): Text {
  return { type: 'text', value };
}

function toFigure(img: Element): Element {
  const src = String(img.properties.src);
  const alt = String(img.properties.alt ?? '');
  const title = img.properties.title;

  // "" keeps the caption hidden; any other title replaces the alt text.
  const caption = title === undefined || title === null ? alt : String(title);

  const { props } = getImageProps({
    src,
    alt,
    ...readDimensions(src),
    sizes: SIZES,
  });

  const image: Element = {
    type: 'element',
    tagName: 'img',
    properties: {
      src: props.src,
      srcSet: props.srcSet,
      sizes: props.sizes,
      width: props.width,
      height: props.height,
      alt,
      loading: 'lazy',
      decoding: 'async',
    },
    children: [],
  };

  const children: Node[] = [
    {
      type: 'element',
      tagName: 'a',
      properties: { href: src },
      children: [image],
    },
  ];
  if (caption.trim() !== '') {
    children.push({
      type: 'element',
      tagName: 'figcaption',
      properties: {},
      children: [text(caption)],
    });
  }

  return { type: 'element', tagName: 'figure', properties: { className: ['photo'] }, children };
}

function walk(parent: Root | Element): void {
  parent.children = parent.children.map((child) => {
    if (isElement(child) && child.tagName === 'p') {
      const img = loneLocalImage(child);
      if (img) return toFigure(img);
    }
    if (isElement(child) || child.type === 'root') walk(child as Root | Element);
    return child;
  });
}

/** rehype plugin: see the comment at the top of this file. */
export default function rehypeFigures() {
  return (tree: Root) => walk(tree);
}
