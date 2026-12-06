import { useState } from 'react'
import { experience } from '../data/experience.js'

export default function Experience() {
  const [i, setI] = useState(0)
  const onKey = (e) => {
    const n = experience.length
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setI((i + 1) % n) }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setI((i + n - 1) % n) }
  }
  const job = experience[i]
  return (
    <section id="experience">
      <div className="wrap">
        <p className="sec">experience</p>
        <div className="xp">
          <div className="tabs" role="tablist" aria-label="Experience" onKeyDown={onKey}>
            {experience.map((x, k) => (
              <button
                key={x.tab}
                className="tab"
                role="tab"
                id={`t${k}`}
                aria-selected={k === i}
                aria-controls="xp-panel"
                tabIndex={k === i ? 0 : -1}
                onClick={() => setI(k)}
              >
                {x.tab}
              </button>
            ))}
          </div>
          <div className="panel" role="tabpanel" id="xp-panel" aria-labelledby={`t${i}`}>
            <h3>{job.role} <em>@ {job.org}</em></h3>
            <span className="when">{job.when}</span>
            <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
