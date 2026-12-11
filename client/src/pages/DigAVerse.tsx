import { useState } from "react";
import ProjectPage, { TitleBand } from "@/components/ProjectPage";
import { RULES } from "./digAVerseData";

/* ---------- Poem + puzzle generator (JavaScript port of the Python notebook) ---------- */

const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PADDING = 10;
const NOISE_ROWS = 5;

function expand(template: string): string {
  return template.replace(/#(\w+)#/g, (match, key: "name" | "adj") => (RULES[key] ? expand(pick(RULES[key])) : match));
}

function generatePoem(): string[] {
  const a = pick(RULES.a_pairs);
  const b = pick(RULES.b_pairs);
  return [pick(a.line1), pick(a.line2), pick(b.line3), pick(b.line4)].map(line =>
    expand(line).replace("{A1}", a.a1).replace("{A2}", a.a2).replace("{B1}", b.b1).replace("{B2}", b.b2),
  );
}

type Puzzle = { lines: string[]; grid: string[][]; placements: Record<number, { offset: number; len: number }> };

function buildPuzzle(): Puzzle {
  const lines = generatePoem();
  const ready = lines.map(line => line.replace(/[^a-zA-Z]/g, "").toUpperCase());
  const cols = Math.max(...ready.map(l => l.length)) + PADDING;
  const noiseRow = () => Array.from({ length: cols }, () => pick([...ALPHABET]));
  const grid: string[][] = [];
  const placements: Puzzle["placements"] = {};
  for (let i = 0; i < NOISE_ROWS; i++) grid.push(noiseRow());
  ready.forEach(letters => {
    const offset = Math.floor(Math.random() * (cols - letters.length + 1));
    const row = noiseRow();
    for (let j = 0; j < letters.length; j++) row[offset + j] = letters[j];
    placements[grid.length] = { offset, len: letters.length };
    grid.push(row);
  });
  for (let i = 0; i < NOISE_ROWS; i++) grid.push(noiseRow());
  return { lines, grid, placements };
}

const rhymePairs = `day / way    dawn / on    night / sight
hill / still    gate / late    trail / tale
deep / sleep    fled / said    run / done
fear / there    roar / before    track / back`;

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

const notebookUrl =
  "https://notebooksharing.space/view/19e821a4caebe4b3638062f6783f281e55113319c9b802f55dad942899c90f23";

function PuzzleBlock() {
  const [puzzle, setPuzzle] = useState(buildPuzzle);
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="puzzle-block">
      <div className={revealed ? "puzzle is-revealed" : "puzzle"}>
        <div
          className="puzzle-grid"
          role="img"
          aria-label={
            revealed
              ? `Word-search puzzle with the hidden poem shown in bold: ${puzzle.lines.join(" / ")}`
              : "Word-search puzzle of random letters with a four-line poem hidden in it"
          }
        >
          {puzzle.grid.map((row, r) => {
            const place = puzzle.placements[r];
            return (
              <div className="puzzle-row" key={r}>
                {row.map((ch, c) => (
                  <span key={c} className={place && c >= place.offset && c < place.offset + place.len ? "hit" : undefined}>
                    {ch}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <p className="puzzle-note">Find the hidden poem of a little T-Rex’s adventure in the puzzle above!</p>
      <div className="puzzle-actions">
        <button className="square-btn" type="button" onClick={() => { setPuzzle(buildPuzzle()); setRevealed(false); }}>
          Generate a new poem
        </button>
        <button className="square-btn is-quiet" type="button" onClick={() => setRevealed(v => !v)} aria-expanded={revealed}>
          {revealed ? "Hide the answer" : "Reveal the answer"}
        </button>
      </div>
      {revealed && <p className="answer" aria-live="polite">{puzzle.lines.join("\n")}</p>}
    </div>
  );
}

export default function DigAVerse() {
  return (
    <ProjectPage title="Dig A Verse" more={["mapo-tofu-maybe", "tree-grown-together", "flying-kiwi"]}>
      <div className="wide top-main">
        <PuzzleBlock />

        <TitleBand
          overlap={false}
          title="Dig A Verse"
          lede="A generator that buries tiny dinosaur poems in a word search. Dig one up."
          meta={[
            { label: "My role", value: "Concept, Writing, Programming (Solo Project)" },
            { label: "Tools", value: "Python, Tracery, Claude" },
            { label: "Year", value: "2026" },
          ]}
        />

        <div className="article" style={{ maxWidth: 1000 }}>
          <section id="overview">
            <h2>Overview</h2>
            <p>
              Dig a Verse is a generative poetry machine that writes a four-line poem about a little T-Rex's adventure,
              then buries each one inside a word-search puzzle.
            </p>
          </section>

          <section id="inspiration">
            <h2>Inspiration</h2>
            <p>
              This project started as a study of children’s literature through Tracery. I wanted to experiment with ways to
              abstract the structure of a children’s story into code. For my protagonist, I went with the undefeated
              champion of childhood: dinosaurs.
            </p>
          </section>

          <section id="key-decisions">
            <h2>Key decisions</h2>

            <h3 className="h3-gap">{"01  Write the poems myself"}</h3>
            <p>
              Before writing any code, I wrote the poem by hand, about a young T-rex slipping away on an adventure, with one
              story beat per line.
              <br /><br />
              This was the very first version:
            </p>
            <p className="poem-box">{`Mighty Little Rex crept past the gate one day
and deep into the Fern Forest made his way
Old Spinosaurus let out one great roar
and Rex’s legs moved faster than before`}</p>

            <h3 className="h3-gap">{"02  Pick the rhyme first, then write the lines"}</h3>
            <p>After creating a few versions of the poem, these are the twelve rhyming pairs I settled on:</p>
            <pre className="code">{rhymePairs}</pre>
            <p>
              However, Tracery chooses each element independently, so a line ending in “day” was never guaranteed to meet a
              line ending in “way.”
              <br /><br />
              The rhymes kept breaking, and the words also carried different meanings, some about time, some about place.
              <br /><br />
              The solution was to use nested dictionaries.
              <br /><br />
              The outer layer holds the swappable name and adj lists plus two groups of pairs, a_pairs for the first two
              lines and b_pairs for the last two:
            </p>
            <pre className="code">{rulesSnippet}</pre>
            <p>Each pair keeps its two rhyme words together with the candidate lines written to end on them:</p>
            <pre className="code">{pairSnippet}</pre>
            <p>
              generate_poem() picks one a_pair and one b_pair, pulls a candidate line for each of the four slots, expands
              them with Tracery, and substitutes the rhyme words back in at the line ends, so the rhyme is guaranteed every
              time, in correct context.
            </p>

            <h3 className="h3-gap">{"03  Hide the poem in a word search"}</h3>
            <p>
              Reading-and-writing games are a common memory for everyone. I wrote functions that fill a row with random
              letters and hide one line of the poem at a random offset inside a row of noise. Stacking noise rows above and
              below turns it into a “find the poem” puzzle, with the answer printed underneath.
            </p>
            <pre className="code is-noise">DLVJIF<strong>MIGHTYLITTLEREXCREPTAWAYBEFORETHEDAWN</strong>ZNMY</pre>
            <p className="small" style={{ color: "#555" }}>One poem row from the notebook: the line sits at a random offset, surrounded by noise.</p>
          </section>

          <section>
            <a className="text-link" href={notebookUrl} target="_blank" rel="noopener noreferrer" style={{ textUnderlineOffset: 4 }}>
              Link to Jupyter Notebook for full code.
            </a>
          </section>
        </div>
      </div>
    </ProjectPage>
  );
}
