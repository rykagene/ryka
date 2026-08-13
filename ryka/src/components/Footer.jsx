import { profile } from '../data/profile.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" id="contact">
      <div className="footer__top">
        <p className="footer__mark">
          Let&rsquo;s build<span>.</span>
        </p>
        <div className="footer__links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="/#work">Work</a>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© {year} {profile.name}.</span>
        <span>UX Design · Frontend Engineering · {profile.location}</span>
      </div>
    </footer>
  )
}
