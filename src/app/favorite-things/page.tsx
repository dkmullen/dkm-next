import type { Metadata } from 'next';
import Image from 'next/image';
import { videos } from '@/data/music';
import { renderMarkdown } from '@/lib/markdown';

export const metadata: Metadata = {
  title: 'Favorite Things - Music',
  description: 'Some of my favorite music.',
};

export default function FavoriteThingsPage() {
  return (
    <>
      <div className="headline">
        <h2>Favorite Things - Music</h2>
        <p className="smaller">
          Some of my favorite music, <a href="/books">books</a> and <a href="/other-favorites">other things</a> on the web.
        </p>
      </div>
      <div id="music-grid">
        {videos.map((video) => (
          <div className="card-wrapper" key={video.id}>
            <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
              <div className="m_load_here">
                <Image
                  className="video-thumbnail"
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt="YouTube Video"
                  width={480}
                  height={360}
                />
              </div>
              <div className="video-description" dangerouslySetInnerHTML={{ __html: renderMarkdown(video.description) }} />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
