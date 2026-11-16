import { useEffect, useState } from "react";
import ProjectLayout from "@/components/ProjectLayout";
import { RULES, heroGrid, heroPoem, rhymePairs } from "./digAVerseData";

/* ---------- Poem + puzzle generator (JavaScript port of the Python notebook) ---------- */

const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const randomLetter = () => ALPHABET[Math.floor(Math.random() * 26)];

function expand(template: string) {
  return template.replace("#adj#", pick(RULES.adj)).replace("#name#", pick(RULES.name));
}

function generatePoem(): string[] {
  const a = pick(RULES.a_pairs);
  const b = pick(RULES.b_pairs);
  const lines = [pick(a.line1), pick(a.line2), pick(b.line3), pick(b.line4)].map(expand);
  return lines.map(line =>
    line
      .split("{A1}").join(a.a1)
      .split("{A2}").join(a.a2)
      .split("{B1}").join(b.b1)
      .split("{B2}").join(b.b2),
  );
}

function makePuzzle(poem: string[]): string[] {
  const cleaned = poem.map(line => line.replace(/[^a-zA-Z ]/g, "").toUpperCase().trim());
  const PADDING = 10;
  const NOISE_ROWS = 5;
  const longest = Math.max(...cleaned.map(line => line.replace(/ /g, "").length));
  const cols = longest + PADDING;
  const noiseRow = () => Array.from({ length: cols }, randomLetter);
  const poemRow = (line: string) => {
    const letters = line.replace(/ /g, "");
    const offset = Math.floor(Math.random() * (cols - letters.length + 1));
    return Array.from({ length: cols }, (_, i) =>
      i >= offset && i < offset + letters.length ? letters[i - offset] : randomLetter(),
    );
  };
  const rows = [
    ...Array.from({ length: NOISE_ROWS }, noiseRow),
    ...cleaned.map(poemRow),
    ...Array.from({ length: NOISE_ROWS }, noiseRow),
  ];
  return rows.map(row => row.join(" "));
}

/* ---------- Page ---------- */

const facts = [
  ["Year", "2026"],
  ["Medium", "Creative Coding, Generative Poetry"],
  ["Tools", "Python, Tracery, p5.js, Jupyter"],
  ["Role", "Concept, Writing, Programming"],
];

const rulesSnippet = `rules = {
    "name": [...],
    "adj": [...],
    "a_pairs": [...],
    "b_pairs": [...],
}`;

const pairSnippet = `"a_pairs": [
    {
        "a1": "day",
        "a2": "way",
        "line1": [...],   # candidate sentences ending in {A1}
        "line2": [...],
    },
    {
        "a1": "dawn",
        "a2": "on",
        "line1": [...],
        "line2": [...],
    },
]`;

/* Sizes the monospace text so the whole grid fits its box with no horizontal scrolling. */
function PuzzleBox({ text }: { text: string }) {
  const columns = Math.max(...text.split("\n").map(line => line.length));
  return (
    <div className="pj-puzzle" style={{ "--cols": columns } as React.CSSProperties}>
      <pre>{text}</pre>
    </div>
  );
}

export default function DigAVerse() {
  const [revealed, setRevealed] = useState(false);
  const [demo, setDemo] = useState<{ grid: string[]; poem: string[] } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function generate() {
    const poem = generatePoem();
    setDemo({ grid: makePuzzle(poem), poem });
  }

  return (
    <ProjectLayout active="dig-a-verse">

        <section className="pj-top">
          <h1 className="pj-title">Dig A Verse</h1>
          <p className="pj-lede">
            A generative poetry machine that writes tiny dinosaur poems, then buries each one inside a word-search puzzle.
          </p>
        </section>

        <section className="pj-hero">
          <PuzzleBox text={heroGrid} />
          <p className="pj-caption">Do an excavation to find the hidden T-rex adventure.</p>
          <button className="pj-link" type="button" onClick={() => setRevealed(value => !value)} aria-expanded={revealed}>
            {revealed ? "Hide the poem" : "Reveal the poem"}
          </button>
          {revealed && <p className="pj-poem">{heroPoem.map(line => <span key={line}>{line}</span>)}</p>}
        </section>

        <div className="pj-column">
          <p className="pj-facts">
            <span><b>Role</b> Concept, Writing, Programming</span>
            <span><b>Tools</b> Python, Tracery, p5.js, Jupyter</span>
            <span><b>Year</b> 2026</span>
          </p>

          <section className="pj-section">
            <h2>Premise</h2>
            <p>
              An extended study of children’s literature. It began as a failed attempt to build an algorithmic grammar for
              humor out of <em>Peter Pan</em>. I realized I first needed to know what makes a sentence funny, and that
              children’s books aren’t always funny anyway. Revisiting <em>The Giving Tree</em>, <em>Dad, I Want the Moon</em>{" "}
              and <em>The Very Hungry Caterpillar</em>, I noticed how much of their playfulness comes from short, rhyming
              sentences, so I set out to generate them.
            </p>
          </section>

          <section className="pj-section">
            <h2>Key decisions</h2>

            <div className="pj-decision">
              <h3><span>01</span> Write the poems myself</h3>
              <p>
                Because this was a genre study, I didn’t want to import an existing text as a corpus. I wrote the poems
                around the subject that thrilled me most as a child, dinosaurs, borrowing the narrative shape of{" "}
                <em>Peter Rabbit</em> for a young T-rex slipping away on an adventure. This was the very first one:
              </p>
              <p className="pj-poem pj-poem-inline">
                <span>Mighty Little Rex crept past the gate one day</span>
                <span>and deep into the Fern Forest made his way</span>
                <span>Old Spinosaurus let out one great roar</span>
                <span>and Rex’s legs moved faster than before</span>
              </p>
            </div>

            <div className="pj-decision">
              <h3><span>02</span> Pick the rhyme first, then write the lines</h3>
              <p>
                Tracery chooses each element independently, so a line ending in “day” was never guaranteed to meet a line
                ending in “way.” The rhymes kept breaking, and the words also carried different meanings, some about time,
                some about place. The fix was to choose a rhyming pair first, then slot it into lines written to carry that
                pair’s meaning. These are the twelve pairs I settled on:
              </p>
              <ul className="pj-pairs">
                {rhymePairs.map(pair => <li key={pair}>{pair}</li>)}
              </ul>
              <p>
                A search pointed me to nested dictionaries. The outer layer holds the swappable <code>name</code> and{" "}
                <code>adj</code> lists plus two groups of pairs, <code>a_pairs</code> for the first two lines and{" "}
                <code>b_pairs</code> for the last two:
              </p>
              <pre className="pj-code">{rulesSnippet}</pre>
              <p>Each pair keeps its two rhyme words together with the candidate lines written to end on them:</p>
              <pre className="pj-code">{pairSnippet}</pre>
              <p>
                <code>generate_poem()</code> picks one <code>a_pair</code> and one <code>b_pair</code>, pulls a candidate
                line for each of the four slots, expands them with Tracery, and substitutes the rhyme words back in at the
                line ends, so the rhyme is guaranteed every time.
              </p>
            </div>

            <div className="pj-decision">
              <h3><span>03</span> Hide the poem in a word search</h3>
              <p>
                Researching children’s literature, I kept running into reading-and-writing games, and the word search
                caught my eye: a grid I could build by counting, which connected back to grid and pixel exercises from an
                earlier ICM class. It wasn’t a direct port of my p5.js sketches. In p5, x and y already mean a pixel’s
                position, but here i and j are just numbers, so I had to construct position and direction myself. With help
                from a classmate, I wrote functions that fill a row with random letters and hide one line of the poem at a
                random offset inside a row of noise. Stacking noise rows above and below turns it into a “find the poem”
                puzzle, with the answer printed underneath.
              </p>
            </div>
          </section>
        </div>

        <section className="pj-demo-section">
          <div className="pj-column">
            <h2 className="pj-h2">Outcome</h2>
            <p className="pj-text">
              A small machine that works every time. Press the button and it writes a new poem and buries it in a fresh
              grid.
            </p>
          </div>
          <div className="pj-demo">
            <button className="pj-button" type="button" onClick={generate}>
              {demo ? "Generate another" : "Generate a poem & puzzle"}
            </button>
            <PuzzleBox text={demo ? demo.grid.join("\n") : "Press “Generate” to build a fresh puzzle."} />
            {demo && (
              <p className="pj-poem" aria-live="polite">
                <small>Answer</small>
                {demo.poem.map(line => <span key={line}>{line}</span>)}
              </p>
            )}
          </div>
        </section>

        <div className="pj-column">
          <section className="pj-section">
            <h2>Reflection</h2>
            <p>
              For much of the semester I was fixated on making meaning out of messy text. From a filmmaking background, I
              work with script development and narrative prose regularly, and I’m drawn to the unspoken parts of dialogue
              as much as the written ones. I kept wondering whether the meaning buried in the unsaid could be coded at all.
            </p>
            <p>
              Designing this Tracery rule convinced me that making meaning still takes a great deal of deliberate human
              input: you have to be very intentional about the “said” for the “unsaid” to come through. Tracery is good at
              holding a strict structure in place, which left me with a question we kept returning to in class: whether
              meaning is an essential part of computational text.
            </p>
          </section>
        </div>

        <div className="pj-column">
          <a
            className="pj-view"
            href="https://notebooksharing.space/view/19e821a4caebe4b3638062f6783f281e55113319c9b802f55dad942899c90f23#displayOptions="
            target="_blank"
            rel="noopener noreferrer"
          >
            View the full Jupyter notebook →
          </a>
        </div>
    </ProjectLayout>
  );
}
