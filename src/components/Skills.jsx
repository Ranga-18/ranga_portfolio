import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <p className="sec">skills</p>
        <div className="grid g3">
          {skills.map((s) => (
            <div className="card" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}
