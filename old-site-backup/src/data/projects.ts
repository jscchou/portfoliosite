export type Project = {
  title: string;
  image: string;
  alt: string;
  slug?: string;
  year?: string;
  about?: string;
  /* "contain" shows the whole image inside the hero frame (with `background` around it) instead of cropping it to fill. */
  fit?: "cover" | "contain";
  background?: string;
};

export const projects: Project[] = [
  {
    title: "Tree, Grown Together",
    slug: "tree-grown-together",
    year: "2025",
    about: "A collaborative educational game",
    image: "/images/home/tree-grown-together.jpg",
    alt: "The Tree, Grown Together controller of felt flowers on a wooden box, in front of a screen at the ITP Winter Show",
  },
  {
    title: "Mapo Tofu, Maybe",
    slug: "mapo-tofu-maybe",
    year: "2026",
    about: "An interactive exhibition about food heritage",
    image: "/images/home/mapo-tofu-maybe.jpg",
    alt: "A visitor using hand gestures to drag ingredients on a large Mapo Tofu, Maybe screen",
  },
  {
    title: "Dig A Verse",
    slug: "dig-a-verse",
    year: "2026",
    about: "A poetry machine",
    image: "/images/home/dig-a-verse.png",
    alt: "A word-search grid of letters with a dinosaur poem hidden inside",
    fit: "contain",
    background: "#f2f0ea",
  },
  {
    title: "Tree, Grown Together 2.0",
    image: "/manus-storage/async-images/OWIjRgQA27zAJZfBg4DITs/image-3.webp",
    alt: "Project placeholder image for Tree, Grown Together 2.0",
  },
  {
    title: "Flying Kiwi",
    image: "/manus-storage/async-images/OWIjRgQA27zAJZfBg4DITs/image-3.webp",
    alt: "Project placeholder image for Flying Kiwi",
  },
  {
    title: "[Project 4]",
    image: "/manus-storage/async-images/OWIjRgQA27zAJZfBg4DITs/image-3.webp",
    alt: "A floating wave of transparent glass, project placeholder",
  },
];
