import SocialIcons from './SocialIcons.jsx'
import useTyped from '../hooks/useTyped.js'
import { profile } from '../data/profile.js'
import { heroCode } from '../data/heroCode.js'

export default function Hero() {
  const typed = useTyped(profile.tagline)
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div>
          <p className="hello">&lt; hi, I’m {profile.nick} /&gt;</p>
          <h1>{profile.name}</h1>
          <p className="typed" aria-label={`Machine Learning Engineer ${profile.tagline}`}>{typed}</p>
          <p className="lede">{profile.lede}</p>
          <div className="btns">
            <a className="btn p" href="#projects">View my work</a>
            <a className="btn" href="#contact">Get in touch</a>
            <a className="btn" href="/Ranganathan_P_Resume.pdf" download>Download resume ↓</a>
          </div>
          <SocialIcons className="hero-social" />
          <p className="avail"><b></b>Open to work</p>
        </div>
        <div className="win" aria-hidden="true">
          <div className="win-bar"><i></i><i></i><i></i><span>{profile.nick}@dev</span></div>
          <pre dangerouslySetInnerHTML={{ __html: heroCode }} />
        </div>
      </div>
    </section>
  )
}
