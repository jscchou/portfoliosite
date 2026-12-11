import ProjectPage, { TitleBand } from "@/components/ProjectPage";
import { asset } from "@/lib/asset";

const GAME_URL = "https://editor.p5js.org/sc8142/full/fZ7afaQpD";

export default function WhenJennyMeetsJerry() {
  return (
    <ProjectPage title="When Jenny Meets Jerry" more={["dig-a-verse", "mapo-tofu-maybe", "tree-grown-together-2"]}>
      <div className="wide top-main is-tight">
        <section className="boxed play-box" aria-label="Play the game">
          <div className="play-screen">
            <img src={asset("/images/when-jenny-meets-jerry/elevator.png")} alt="Pixel-art Jenny waiting by the office elevator on the first floor" />
            <div className="play-veil" aria-hidden="true" />
            <div className="play-center">
              <a className="play-btn" href={GAME_URL} target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 3l12 7-12 7z" /></svg>
                Play
              </a>
            </div>
          </div>
          <div className="play-foot">
            <p>Made in p5.js. Plays right here in your browser.</p>
            <a href={GAME_URL} target="_blank" rel="noopener noreferrer">Open full screen ↗</a>
          </div>
        </section>

        <TitleBand
          overlap={false}
          title="When Jenny Meets Jerry"
          lede="A tiny pixel game set in an office elevator. You have sixty floors to talk to your crush."
          meta={[
            { label: "My role", value: "Game Design, Programming (Solo Project)" },
            { label: "Tools", value: "p5.js, Claude Code" },
            { label: "Year", value: "2026" },
          ]}
        />

        <div className="boxed jenny-text">
          <p>A game about the absurdity of language.</p>
          <p>Inspired by our superhuman power to always say something back, <br />even when we have no idea what we just heard.</p>
        </div>
      </div>
    </ProjectPage>
  );
}
