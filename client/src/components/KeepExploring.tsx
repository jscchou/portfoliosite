import { projects } from "@/data/projects";
import { asset } from "@/lib/asset";

/* Three small project cards at the end of each project page. */
export default function KeepExploring({ slugs }: { slugs: string[] }) {
  const picks = slugs.map(slug => projects.find(p => p.slug === slug)).filter(p => p !== undefined);
  return (
    <section className="keep" aria-labelledby="keep-title">
      <div className="wrap">
        <h2 id="keep-title" className="sec-h2">Keep Exploring</h2>
        <div className="mini">
          {picks.map(p => (
            <a key={p.slug} className="mini-card" href={`#project/${p.slug}`}>
              <img src={asset(p.image)} alt={p.alt} loading="lazy" decoding="async" />
              <div className="mini-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="mini-tags" aria-label="Tags">
                  {p.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
                <p className="mini-go">View project →</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
