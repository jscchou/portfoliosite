export const heroGrid = `G Z P Z Q F Q Q H Z A A L S N C E Z Y H H W B N X Y N T O B K R P W D U L A E X C D Z A O F R X
K M P E F V B P H C Y G G V Z V Y Y S X C D R P R M G K E R N J L O Q M K P M I A C F W W P A P
C R T X Q H S T K R T D F V F U L K L Y T J H D F C F Y N L F V B V Q V H N F X S A L P Q M V H
H F R C O Z N Y X P B J B I V J B N H F M C K U E E X X P B I E U Q X P A G L Z E L T Y N P S P
J E R S I E Y X A M V E W A I S K U H S N I V M Y Z E E E D M D F A U O Z E C D U J E J R K M P
T F F B R A V E L I T T L E R E X C R E P T A W A Y B E F O R E T H E D A W N F M G W X R Y B T
X Y B Z A M O C T H R O U G H T W I S T E D F E R N S A N D B O L D L Y M A R C H I N G O N M Y
F W H I W T K X B T H E F O R E S T S H O O K W I T H O N E T R E M E N D O U S R O A R H M E J
Q Z R P S D R T B A N D R E X F O R G O T E A C H S T E P H E T O O K B E F O R E Q T X K Q J J
W T Q Y R G C T K G L C K V N D C U C U Z Y O Q T A V U W O P Q Q M M C H A B V N B H I W S M X
N O Z H M M K P H U U C B P F P L W T G Y O U U Y T V X T W V I H P P M J T M Q W A F K G J M W
E C R F C Q J T M X X O D F W N G V K L U S V G I C A K Q I E V Q G H T W I W M F M O M N O T V
I V F V M T I D G G B L Z U W L A C Q S B M T O W O H A R E D J G O L A L F E S Z N Q B J G N M
R H H S Z S O Z A V S C C N X Y V G E B P Q T R T P P V Z V K E I E L J J U U A Z C V C F Q D V`;

export const heroPoem = [
  "Brave Little Rex crept away before the dawn",
  "through twisted ferns and boldly marching on",
  "The forest shook with one tremendous roar",
  "and Rex forgot each step he took before",
];

export const rhymePairs = [
  "day / way", "dawn / on", "night / sight", "hill / still", "gate / late", "trail / tale",
  "deep / sleep", "fled / said", "run / done", "fear / there", "roar / before", "track / back",
];

type APair = { a1: string; a2: string; line1: string[]; line2: string[] };
type BPair = { b1: string; b2: string; line3: string[]; line4: string[] };

export const RULES: { name: string[]; adj: string[]; a_pairs: APair[]; b_pairs: BPair[] } = {
    "name": ["Dino Rex", "Little Rex"],
    "adj": ["Mighty", "Bold", "Bored", "Brave"],
    "a_pairs": [
      { "a1": "day", "a2": "way",
        "line1": ["#adj# #name# crept past the gate one {A1}", "#adj# #name# wandered off one sleepy {A1}", "#adj# #name# slipped out to roam one {A1}"],
        "line2": ["and deep into the Fern Forest made his {A2}", "and tiptoed down the dark and twisting {A2}", "past every warning sign along the {A2}"] },
      { "a1": "dawn", "a2": "on",
        "line1": ["#adj# #name# slipped out at break of {A1}", "#adj# #name# crept away before the {A1}"],
        "line2": ["while Mama slept, he charged and carried {A2}", "and stomped the Fern Forest, bravely crashing {A2}", "through twisted ferns and boldly marching {A2}"] },
      { "a1": "night", "a2": "sight",
        "line1": ["#adj# #name# crept out beneath the {A1}", "#adj# #name# snuck out before the {A1}", "#adj# #name# vanished in the dead of {A1}"],
        "line2": ["and Spinosaurus lurked just out of {A2}", "and something in the dark was quite a {A2}", "and shadows hid a most alarming {A2}"] },
      { "a1": "hill", "a2": "still",
        "line1": ["#adj# #name# went marching up the {A1}", "#adj# #name# climbed to the top of Fern-Frond {A1}"],
        "line2": ["where all the world was cold and {A2}", "where even brave explorers dared stand {A2}", "past every twisted tree and every shadow {A2}"] },
      { "a1": "gate", "a2": "late",
        "line1": ["#adj# #name# squeezed beneath the mossy {A1}", "#adj# #name# crept beneath the old forbidden {A1}"],
        "line2": ["and wandered in the forest, dark and {A2}", "he'd heard the warnings — but it was too {A2}", "the hour had passed, the sun had set too {A2}"] },
      { "a1": "trail", "a2": "tale",
        "line1": ["#adj# #name# set off along a narrow {A1}", "#adj# #name# followed one forgotten {A1}"],
        "line2": ["to find the Forest monster of old {A2}", "the kind that every dino knew by {A2}", "that every little dino whispered as a {A2}"] },
      { "a1": "deep", "a2": "sleep",
        "line1": ["#adj# #name# crept in while all was {A1}", "#adj# #name# tiptoed where the tall ferns grow {A1}"],
        "line2": ["while Mama Rex was lost in heavy {A2}", "and left her snoring, tangled deep in {A2}", "into a world beyond a dreamer's {A2}"] }
    ],
    "b_pairs": [
      { "b1": "fled", "b2": "said",
        "line3": ["Old Spinosaurus snapped and Rex {B1}", "Rex dropped his berries, turned his tail, and {B1}", "One roar rang out and Rex {B1}"],
        "line4": ["and never touched that forest, just like Mama {B2}", "now believed the words Mama always {B2}", "and every step rang with what Mama {B2}"] },
      { "b1": "run", "b2": "done",
        "line3": ["He heard a SNAP and turned to {B1}"],
        "line4": ["and never went back once the chase was {B2}", "and vowed his forest days were good and {B2}", "and swore the whole adventure had been {B2}"] },
      { "b1": "fear", "b2": "there",
        "line3": ["A shadow loomed above him, cold with {B1}", "Two yellow eyes blinked close — he froze with {B1}"],
        "line4": ["he ran home and vowed to stay right {B2}"] },
      { "b1": "roar", "b2": "before",
        "line3": ["Old Spinosaurus let out one great {B1}", "The forest shook with one tremendous {B1}"],
        "line4": ["and Rex ran faster than he'd run {B2}", "and Rex forgot each step he took {B2}", "and Rex's legs moved faster than {B2}"] },
      { "b1": "track", "b2": "back",
        "line3": ["Those heavy footsteps thundered down his {B1}", "He heard the monster gaining on his {B1}"],
        "line4": ["and raced home and never once looked {B2}", "and ran and ran and never once glanced {B2}"] }
    ]
};
