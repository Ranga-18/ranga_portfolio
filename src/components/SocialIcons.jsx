import Icon from './Icon.jsx'
import { socials } from '../data/socials.js'

export default function SocialIcons({ className = '' }) {
  return (
    <div className={`social ${className}`}>
      {socials.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} profile`} title={s.label}>
          <Icon name={s.name} />
        </a>
      ))}
    </div>
  )
}
