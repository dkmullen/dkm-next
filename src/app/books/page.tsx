import type { Metadata } from 'next';
import Image from 'next/image';
import { books, type Book } from '@/data/books';
import { renderInline, renderMarkdown } from '@/lib/markdown';

export const metadata: Metadata = {
  title: 'Books',
  description: 'Books I love.',
};

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <div className="stars">
      {Array.from({ length: full }, (_, i) => (
        <Image key={`f${i}`} src="/assets/images/icons/blue_star.svg" alt="blue star" width={24} height={24} className="blue_star" unoptimized />
      ))}
      {half && <Image src="/assets/images/icons/half_star.svg" alt="half star" width={24} height={24} className="blue_star" unoptimized />}
      {Array.from({ length: empty }, (_, i) => (
        <Image key={`e${i}`} src="/assets/images/icons/empty_star.svg" alt="empty star" width={24} height={24} className="blue_star" unoptimized />
      ))}
    </div>
  );
}

function BookEntry({ book }: { book: Book }) {
  if (!book.image) {
    // Entries without a cover are shown as a single line with a rating.
    return (
      <div className="book-wrapper">
        <div className="star-wrapper">
          <span dangerouslySetInnerHTML={{ __html: renderInline(book.title) }} />
          {book.rating !== undefined && <Stars rating={book.rating} />}
          {book.ratedOn}
        </div>
      </div>
    );
  }

  const image = (
    <div className="book-image">
      <Image src={book.image.src} alt={book.image.alt} width={200} height={300} sizes="200px" style={{ height: 'auto', width: 'auto', maxWidth: '200px' }} />
    </div>
  );
  const description = (
    <div className="book-description">
      <h3 dangerouslySetInnerHTML={{ __html: renderInline(book.title) }} />
      {book.description && <div dangerouslySetInnerHTML={{ __html: renderMarkdown(book.description) }} />}
    </div>
  );

  return (
    <div className="book-wrapper">
      {book.imageRight ? (
        <>
          {description}
          {image}
        </>
      ) : (
        <>
          {image}
          {description}
        </>
      )}
    </div>
  );
}

export default function BooksPage() {
  return (
    <>
      <div className="headline">
        <h2>Favorite Things - Books</h2>
        <p className="smaller">
          Some of my favorite <a href="/favorite-things">music</a>, books and <a href="/other-favorites">other things</a> on the web.
        </p>
      </div>
      {books.map((book) => (
        <BookEntry key={book.title} book={book} />
      ))}
    </>
  );
}
