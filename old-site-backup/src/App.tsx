import { useEffect, useState } from "react";
import Home from "./pages/Home";
import DigAVerse from "./pages/DigAVerse";
import MapoTofu from "./pages/MapoTofu";
import TreeGrownTogether from "./pages/TreeGrownTogether";

const routes: Record<string, React.ComponentType> = {
  "dig-a-verse": DigAVerse,
  "mapo-tofu-maybe": MapoTofu,
  "tree-grown-together": TreeGrownTogether,
};

function projectFromHash() {
  const match = window.location.hash.toLowerCase().match(/^#project\/([a-z0-9-]+)/);
  return match ? match[1] : null;
}

export default function App() {
  const [project, setProject] = useState(projectFromHash);

  useEffect(() => {
    const onHashChange = () => setProject(projectFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const Page = project ? routes[project] : undefined;
  return Page ? <Page /> : <Home />;
}
