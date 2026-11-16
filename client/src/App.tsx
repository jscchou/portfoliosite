import { useEffect, useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import DigAVerse from "./pages/DigAVerse";
import MapoTofu from "./pages/MapoTofu";
import TreeGrownTogether from "./pages/TreeGrownTogether";
import TreeGrownTogether2 from "./pages/TreeGrownTogether2";
import FlyingKiwi from "./pages/FlyingKiwi";

const projectPages: Record<string, React.ComponentType> = {
  "dig-a-verse": DigAVerse,
  "mapo-tofu-maybe": MapoTofu,
  "tree-grown-together": TreeGrownTogether,
  "tree-grown-together-2": TreeGrownTogether2,
  "flying-kiwi": FlyingKiwi,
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

  const project = route.match(/^project\/([a-z0-9-]+)/)?.[1];
  const ProjectPage = project ? projectPages[project] : undefined;
  if (ProjectPage) return <ProjectPage key={project} />;
  if (route === "about") return <About />;
  return <Home />;
}
