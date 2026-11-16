/* The poem rules from the Jupyter notebook. {A1}/{A2}/{B1}/{B2} are replaced with the pair's rhyme words. */

type APair = { a1: string; a2: string; line1: string[]; line2: string[] };
type BPair = { b1: string; b2: string; line3: string[]; line4: string[] };

export const RULES: { name: string[]; adj: string[]; a_pairs: APair[]; b_pairs: BPair[] } = {
  name: ["Dino Rex", "Little Rex"],
  adj: ["Mighty", "Bold", "Bored", "Brave"],
  a_pairs: [
    { a1: "day", a2: "way",
      line1: ["#adj# #name# crept past the gate one {A1}", "#adj# #name# wandered off one sleepy {A1}", "#adj# #name# slipped out to roam one {A1}"],
      line2: ["and deep into the Fern Forest made his {A2}", "and tiptoed down the dark and twisting {A2}", "past every warning sign along the {A2}"] },
    { a1: "dawn", a2: "on",
      line1: ["#adj# #name# slipped out at break of {A1}", "#adj# #name# crept away before the {A1}"],
      line2: ["while Mama slept, he charged and carried {A2}", "and stomped the Fern Forest, bravely crashing {A2}", "through twisted ferns and boldly marching {A2}"] },
    { a1: "night", a2: "sight",
      line1: ["#adj# #name# crept out beneath the {A1}", "#adj# #name# snuck out before the {A1}", "#adj# #name# vanished in the dead of {A1}"],
      line2: ["and Spinosaurus lurked just out of {A2}", "and something in the dark was quite a {A2}", "and shadows hid a most alarming {A2}"] },
    { a1: "hill", a2: "still",
      line1: ["#adj# #name# went marching up the {A1}", "#adj# #name# climbed to the top of Fern-Frond {A1}"],
      line2: ["where all the world was cold and {A2}", "where even brave explorers dared stand {A2}", "past every twisted tree and every shadow {A2}"] },
    { a1: "gate", a2: "late",
      line1: ["#adj# #name# squeezed beneath the mossy {A1}", "#adj# #name# crept beneath the old forbidden {A1}"],
      line2: ["and wandered in the forest, dark and {A2}", "he'd heard the warnings — but it was too {A2}", "the hour had passed, the sun had set too {A2}"] },
    { a1: "trail", a2: "tale",
      line1: ["#adj# #name# set off along a narrow {A1}", "#adj# #name# followed one forgotten {A1}"],
      line2: ["to find the Forest monster of old {A2}", "the kind that every dino knew by {A2}", "that every little dino whispered as a {A2}"] },
    { a1: "deep", a2: "sleep",
      line1: ["#adj# #name# crept in while all was {A1}", "#adj# #name# tiptoed where the tall ferns grow {A1}"],
      line2: ["while Mama Rex was lost in heavy {A2}", "and left her snoring, tangled deep in {A2}", "into a world beyond a dreamer's {A2}"] },
  ],
  b_pairs: [
    { b1: "fled", b2: "said",
      line3: ["Old Spinosaurus snapped and Rex {B1}", "Rex dropped his berries, turned his tail, and {B1}", "One roar rang out and Rex {B1}"],
      line4: ["and never touched that forest, just like Mama {B2}", "now believed the words Mama always {B2}", "and every step rang with what Mama {B2}"] },
    { b1: "run", b2: "done",
      line3: ["He heard a SNAP and turned to {B1}"],
      line4: ["and never went back once the chase was {B2}", "and vowed his forest days were good and {B2}", "and swore the whole adventure had been {B2}"] },
    { b1: "fear", b2: "there",
      line3: ["A shadow loomed above him, cold with {B1}", "Two yellow eyes blinked close — he froze with {B1}"],
      line4: ["he ran home and vowed to stay right {B2}"] },
    { b1: "roar", b2: "before",
      line3: ["Old Spinosaurus let out one great {B1}", "The forest shook with one tremendous {B1}"],
      line4: ["and Rex ran faster than he'd run {B2}", "and Rex forgot each step he took {B2}", "and Rex's legs moved faster than {B2}"] },
    { b1: "track", b2: "back",
      line3: ["Those heavy footsteps thundered down his {B1}", "He heard the monster gaining on his {B1}"],
      line4: ["and raced home and never once looked {B2}", "and ran and ran and never once glanced {B2}"] },
  ],
};
