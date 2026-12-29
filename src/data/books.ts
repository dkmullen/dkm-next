export type Book = {
  title: string; // Markdown, single line
  author?: string;
  image?: { src: string; alt: string };
  description?: string; // Markdown
  /** Put the image on the right instead of the left. */
  imageRight?: boolean;
  /** Star rating out of 5, in halves (e.g. 4.5). */
  rating?: number;
  ratedOn?: string;
};

export const books: Book[] = [
  {
    title: `**Shoeless Joe** by W. P. Kinsella`,
    image: { src: '/assets/images/books/shoeless.jpg', alt: 'Book cover of Shoeless Joe' },
    description: `This is the lyrical novel from 1982 about baseball, love, fathers and sons, writing, self-discovery, and (of course) Shoeless Joe Jackson. You know it from Kevin Costner’s **Field of Dreams** (1989), which moved me when I first saw it (in my mid-20s), but the book is so much richer, deeper, and more magical.`,
  },
  {
    title: `**Cat's Cradle** by Kurt Vonnegut`,
    image: { src: '/assets/images/books/cats_cradle.jpg', alt: "Book cover of Cat's Cradle" },
    imageRight: true,
    description: `**Cat's Cradle** offers the best of Vonnegut's well-known satire and absurdity contained in a compelling and forward-moving story. This novel sheds light on so many aspects of human behavior - our tribalism, our need for purpose, religion, the lies we tell ourselves and each other, our arrogance and short-sightedness, and our profound potential to destroy ourselves. Hilarious and devastating.`,
  },
  {
    title: `**Man's Search for Meaning** by Viktor Frankl`,
    image: { src: '/assets/images/books/frankl.jpg', alt: "Book cover of Man's Search for Meaning" },
    description: `Frankl lost everything in the Nazi concentration camps, including his career, his wife, his wealth and his possessions. Everything **except** the ability to choose his response, which is one of the main themes of this powerful book. A key lesson: We shouldn't ask "What is the meaning of life?" but instead realize that we are the ones being asked.`,
  },
  {
    title: `**What it is Like to go to War** by Karl Marlantes (**Audio:** Read by Bronson Pinchot)`,
    image: { src: '/assets/images/books/marlantes.jpg', alt: 'Book cover What it is Like to Go to War' },
    imageRight: true,
    description: `Marlantes is a wise and insightful narrator of not only his Vietnam experiences but also the of his struggles and growth in the lifetime since he came home. Actor **Bronson Pinchot** brings the narrative to life with a fantastic performance (and those who remember him in _Beverly Hills Cop_ will enjoy noting the difference in his pronunciation of the name "Axel").`,
  },
  {
    title: `**The Great Gatsby** by F. Scott Fitzgerald (**Audio:** Read by Anthony Heald)`,
    image: { src: '/assets/images/books/gatsby.jpg', alt: 'Book cover of The Great Gatsby' },
    description: `Gatsby has so much to say about America, even a century after it was written. It addresses our class distinctions, old money vs. new, celebrity worship, the protections that riches offer vs. the limitations for those born poor - and all of this in a story that is often funny, sometimes tragic, and always perfectly written. Actor **Anthony Heald** gets this performance just right (as always).`,
  },
  {
    title: `**Heart of Darkness** by Joseph Conrad (**Audio:** Read by Kenneth Branagh)`,
    image: { src: '/assets/images/books/conrad.jpg', alt: 'Book cover of Heart of Darkness' },
    imageRight: true,
    description: `I tried and failed in college to get through this short novel on British colonialism in Africa. But I got interested again after falling for **Apocalypse Now** (which is loosely based on _Heart of Darkness_), and this wonderful rendition by British actor and director Kenneth Branagh pulls you into and through this study of power, ambition, greed, madness, and what makes us (and keeps us) human.`,
  },
  {
    title: `**Play It As It Lays** - _Joan Didion_`,
    rating: 4.5,
    ratedOn: 'Apr 2024',
  },
];
