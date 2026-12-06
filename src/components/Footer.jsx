import Icon from './Icon.jsx'
import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <a className="foot-link" href={profile.medium} target="_blank" rel="noopener noreferrer">
          <Icon name="medium" />My writing on Medium
        </a>
      </div>
    </footer>
  )
}
