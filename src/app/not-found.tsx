import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Not found',
};

export default function NotFound() {
  return (
    <div className="headline center article-headline">
      <h1>404, dude</h1>
    </div>
  );
}
