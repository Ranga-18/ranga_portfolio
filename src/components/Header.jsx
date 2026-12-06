import SocialIcons from './SocialIcons.jsx'
import useTheme from '../hooks/useTheme.js'
import useActiveSection from '../hooks/useActiveSection.js'
import { sections } from '../data/sections.js'

export default function Header() {
  const toggleTheme = useTheme()
  const active = useActiveSection(sections)
  return (
    <header>
      <div className="wrap">
        <nav>
          <a className="logo" href="#home">rp<i>_</i></a>
          <div className="links">
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>/{id}</a>
            ))}
          </div>
          <SocialIcons className="nav-social" />
          <button className="icon-btn" onClick={toggleTheme} aria-label="Switch between dark and light theme">◐</button>
        </nav>
      </div>
    </header>
  )
}
