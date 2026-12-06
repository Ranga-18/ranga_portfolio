import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <p className="sec">about me</p>
        <div className="about">
          <img className="photo" src="/photo.jpg" alt={`Portrait of ${profile.name}`} width="512" height="512" />
          <div>
            <h2>I’m Ranganathan, a developer who cares about <em>intelligent</em> software that ships.</h2>
            <p>{profile.about}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
