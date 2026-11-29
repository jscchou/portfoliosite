/* The project cards on the work page, in order. Add a new project here and it appears in the grid. */

export const categories = ["Web-based", "Physical", "3D & XR"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  tags: string[];
  /* Path inside client/public. */
  image: string;
  alt: string;
  /* Which part of the image stays visible in the square card, e.g. "45% center". */
  position?: string;
  /* A light cover image gets a darker shade at the top so the white title stays readable. */
  lightImage?: boolean;
};

export const projects: Project[] = [
  {
    slug: "tree-grown-together-2",
    title: "Tree, Grown Together 2.0",
    description: "Grow a Joshua tree with a friend",
    category: "Physical",
    tags: ["Game", "Unity2D", "Arduino"],
    image: "/images/tree-grown-together-2/hero.jpg",
    alt: "A player using the sun flower and rope water sprayer on the Tree, Grown Together 2.0 arcade cabinet",
    position: "45% center",
  },
  {
    slug: "flying-kiwi",
    title: "Flying Kiwi",
    description: "Fly as a kiwi bird in VR",
    category: "3D & XR",
    tags: ["VR", "Game", "UnrealEngine"],
    image: "/images/flying-kiwi/screenshot-4.jpg",
    alt: "A laughing kiwi bird flies over islands scattered with kiwi fruit",
  },
  {
    slug: "mapo-tofu-maybe",
    title: "Mapo Tofu, Maybe",
    description: "Cook Mapo Tofu with your hands",
    category: "Web-based",
    tags: ["Exhibition", "HandTracking", "GenerativeAI"],
    image: "/images/mapo-tofu-maybe/hero.jpg",
    alt: "A visitor using hand gestures to drag ingredients on a large Mapo Tofu, Maybe screen",
  },
  {
    slug: "dig-a-verse",
    lightImage: true,
    title: "Dig A Verse",
    description: "Find a dinosaur poem in a word search",
    category: "Web-based",
    tags: ["CreativeCoding", "Poetry", "Tracery"],
    image: "/images/home/dig-a-verse.png",
    alt: "A word-search grid of letters with a dinosaur poem hidden inside",
  },
  {
    slug: "tree-grown-together",
    title: "Tree, Grown Together 1.0",
    description: "Grow a tree with light and water",
    category: "Physical",
    tags: ["Installation", "Arduino", "p5js"],
    image: "/images/tree-grown-together/hero.jpg",
    alt: "The Tree, Grown Together controller of felt flowers on a wooden box, in front of a screen",
  },
];
