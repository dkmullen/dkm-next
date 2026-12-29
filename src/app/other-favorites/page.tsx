import type { Metadata } from 'next';
import Image from 'next/image';
import { otherFavorites } from '@/data/other-favorites';
import { renderInline, renderMarkdown } from '@/lib/markdown';

export const metadata: Metadata = {
  title: 'Favorite Things - Best of the Web',
  description: 'Other favorite things on the web.',
};

export default function OtherFavoritesPage() {
  return (
    <>
      <div className="headline">
        <h2>Favorite Things - Best of the Web</h2>
        <p className="smaller">
          Some of my favorite <a href="/favorite-things">music</a>, <a href="/books">books</a> and other things on the web.
        </p>
      </div>

      {otherFavorites.map((item) => (
        <section key={item.title}>
          <h3 className="section-title" dangerouslySetInnerHTML={{ __html: renderInline(item.title) }} />
          {item.image && (
            <div className="item-wrapper">
              <div className="item-image">
                <Image
                  className={item.image.bordered ? 'border-thick' : undefined}
                  src={item.image.src}
                  alt={item.image.alt}
                  width={400}
                  height={300}
                  style={{ height: 'auto', width: 'auto', maxWidth: '100%' }}
                />
              </div>
              <div className="item-description" dangerouslySetInnerHTML={{ __html: renderMarkdown(item.description) }} />
            </div>
          )}
          {item.video && (
            <>
              <div className="m_load_here">
                <Image
                  className="video-thumbnail"
                  src={`https://img.youtube.com/vi/${item.video}/hqdefault.jpg`}
                  alt="YouTube Video"
                  width={480}
                  height={360}
                />
              </div>
              <div dangerouslySetInnerHTML={{ __html: renderMarkdown(item.description) }} />
            </>
          )}
        </section>
      ))}
    </>
  );
}
