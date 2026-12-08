import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>{profile.footerText}</span>
        <span style={{ display: 'flex', gap: '22px' }}>
          <a href={profile.linkedInUrl} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noopener">
            GitHub
          </a>
        </span>
      </div>
    </footer>
  )
}
