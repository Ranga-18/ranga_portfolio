import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <p className="sec">projects</p>
        <div className="grid pg">
          {projects.map((p) => (
            <article className="card proj" key={p.title}>
              <span className="when">{p.when}</span>
              <h3>{p.title}</h3>
              <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              {p.links && (
                <div className="plinks">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
