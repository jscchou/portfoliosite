/* The project cards on the work page, in order. Add a new project here and it appears in the grid. */

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /* Path inside client/public. */
  image: string;
  alt: string;
  /* Which part of the image stays visible in the card, e.g. "45% center". */
  position?: string;
  /* A light cover image gets a stronger shade so the white title stays readable. */
  lightImage?: boolean;
  /* Pixel art: scale it up with hard edges instead of blurring. */
  pixelated?: boolean;
};

export const projects: Project[] = [
  {
    slug: "when-jenny-meets-jerry",
    title: "When Jenny Meets Jerry",
    description: "Talk to your crush in an elevator",
    tags: ["Game", "p5js", "Dialogue"],
    image: "/images/when-jenny-meets-jerry/elevator.png",
    alt: "Pixel-art Jenny waiting by the office elevator",
    position: "80% center",
    lightImage: true,
    pixelated: true,
  },
  {
    slug: "tree-grown-together-2",
    title: "Tree, Grown Together 2.0",
    description: "Grow a Joshua tree with a friend",
    tags: ["Game", "Unity2D", "Arduino"],
    image: "/images/tree-grown-together-2/hero.jpg",
    alt: "A player using the sun flower and rope water sprayer on the Tree, Grown Together 2.0 arcade cabinet",
    position: "45% center",
  },
  {
    slug: "flying-kiwi",
    title: "Flying Kiwi",
    description: "Fly as a kiwi bird in VR",
    tags: ["VR", "Game", "UnrealEngine"],
    image: "/images/flying-kiwi/screenshot-4.jpg",
    alt: "A laughing kiwi flies over islands scattered with kiwi fruit",
  },
  {
    slug: "mapo-tofu-maybe",
    title: "Mapo Tofu, Maybe",
    description: "Cook Mapo Tofu with your hands",
    tags: ["Exhibition", "HandTracking", "GenerativeAI"],
    image: "/images/home/mapo-tofu-maybe.jpg",
    alt: "A visitor using hand gestures to drag ingredients on a large Mapo Tofu, Maybe screen",
  },
  {
    slug: "dig-a-verse",
    title: "Dig A Verse",
    description: "Find a dinosaur poem in a word search",
    tags: ["CreativeCoding", "Poetry", "Tracery"],
    image: "/images/home/dig-a-verse.png",
    alt: "A word-search grid of letters with a dinosaur poem hidden inside",
    lightImage: true,
  },
  {
    slug: "tree-grown-together",
    title: "Tree, Grown Together 1.0",
    description: "Grow a tree with light and water",
    tags: ["Installation", "Arduino", "p5js"],
    image: "/images/home/tree-grown-together.jpg",
    alt: "The Tree, Grown Together controller of felt flowers on a wooden box, in front of a screen",
  },
];
