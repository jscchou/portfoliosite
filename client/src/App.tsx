import { useEffect, useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import DigAVerse from "./pages/DigAVerse";
import MapoTofu from "./pages/MapoTofu";
import TreeGrownTogether from "./pages/TreeGrownTogether";
import TreeGrownTogether2 from "./pages/TreeGrownTogether2";
import FlyingKiwi from "./pages/FlyingKiwi";
import WhenJennyMeetsJerry from "./pages/WhenJennyMeetsJerry";

const projectPages: Record<string, React.ComponentType> = {
  "dig-a-verse": DigAVerse,
  "mapo-tofu-maybe": MapoTofu,
  "tree-grown-together": TreeGrownTogether,
  "tree-grown-together-2": TreeGrownTogether2,
  "flying-kiwi": FlyingKiwi,
  "when-jenny-meets-jerry": WhenJennyMeetsJerry,
};

/* Pages live in the URL hash: #work, #about, #project/<slug>. */
function readHash() {
  return window.location.hash.toLowerCase().replace(/^#/, "");
}

export default function App() {
  const [route, setRoute] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setRoute(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Browsers paint the area you can pull past the page edge with the root colour: keep it white near
  // the top and black (the footer colour) past the middle of the page.
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.classList.toggle("past-midpoint", max > 0 && window.scrollY > max / 2);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [route]);

  const project = route.match(/^project\/([a-z0-9-]+)/)?.[1];
  const ProjectPage = project ? projectPages[project] : undefined;
  if (ProjectPage) return <ProjectPage key={project} />;
  if (route === "about") return <About />;
  return <Home />;
}
