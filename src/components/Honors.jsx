import { honors } from '../data/honors.js'

export default function Honors() {
  return (
    <section id="honors">
      <div className="wrap">
        <p className="sec">honors</p>
        <ul className="hon">
          {honors.map(([name, prize]) => (
            <li key={name}><span><strong>{name}</strong> — {prize}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
