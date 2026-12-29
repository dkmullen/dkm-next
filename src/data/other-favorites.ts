export type OtherFavorite = {
  title: string; // Markdown, single line
  link?: string; // Title link
  image?: { src: string; alt: string; bordered?: boolean };
  video?: string; // YouTube video id, shown as a thumbnail
  description: string; // Markdown
};

export const otherFavorites: OtherFavorite[] = [
  {
    title: `**[The Red Hand Files](https://www.theredhandfiles.com/)**`,
    image: { src: '/assets/images/red-hand-files.jpg', alt: 'The Red Hand Files', bordered: true },
    description: `**Nick Cave** is a well-known and much-loved musician. I know very little about his music. But Cave's writing at The Red Hand Files is astonishingly great. Here he answers letters from fans, often addressing the most painful questions with wisdom, grace and lots of hope. Cave is an everyday sage, an old soul, a man who has lived with his eyes open. Some of his best letters weave several unrelated questions in a cohesive answer, such as [this one about a chance meeting with drummer Charlie Watts](https://www.theredhandfiles.com/do-you-work-out-before-you-go-on-tour/). Other favorites of mine include [this one about a grieving mother](https://www.theredhandfiles.com/aunt-marnie-grief/), and [this gracious and hopeful response to a struggling fan](https://www.theredhandfiles.com/stagger-me/).`,
  },
  {
    title: `**[Yacht Rock](https://www.youtube.com/watch?v=YNTARSM-Fjc)**`,
    video: 'YNTARSM-Fjc',
    description: `If the world was hooked up right, the people who made **Yacht Rock** would all be successful Hollywood creators. In the mid-2000s, before the iPhone, before YouTube, Yacht Rock was spun into existence as a professional-grade, clever, hilarious, and loving triute to the "really smooth music" of the 70s and 80s. In ten short episodes (you can watch them all in an hour), you'll see an alternate take on the history of gentle grooves that includes Loggins, Michael McDonald, Hall and Oates, Steeley Dan, Christopher Cross and Michael Jackson. You might have to jump around to hit all ten episodes, but do it.`,
  },
  {
    title: `**[GI Joe PSA Parodies](https://www.youtube.com/watch?v=F1GO_ssFRwU)**`,
    video: 'F1GO_ssFRwU',
    description: `Speaking of things that went viral before YouTube, these parodies by Fensler Film of GI Joe public service announcements [date to 2003 and were originally distributed on VHS](https://en.wikipedia.org/wiki/Fenslerfilm). The original PSAs from the 80s are very square, and Fensler's overdubbed dialog repeatedly hits the perfect comic notes. Many lines from these videos have fixed themselves in my internal dialog, including "You better bring it", "Nice catch, Niño Blanco", and "I wanna say vinyl purse".`,
  },
];
