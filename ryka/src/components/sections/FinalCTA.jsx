import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import { profile } from '../../data/profile.js'

export default function FinalCTA() {
  return (
    <section className="section final-cta">
      <div className="container">
        <Reveal as="h2" className="final-cta__title">
          Let&rsquo;s build something meaningful.
        </Reveal>
        <Reveal as="p" className="lede final-cta__lede" delay={1}>
          I&rsquo;m interested in working with teams that care deeply about their users, move
          quickly, and enjoy turning ambitious ideas into useful products.
        </Reveal>
        <Reveal as="div" className="final-cta__actions" delay={2}>
          <a href={`mailto:${profile.email}`} className="btn btn--accent">
            Email me <span className="arrow">→</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
            LinkedIn <span className="arrow">→</span>
          </a>
          <Link to="#work" className="btn btn--ghost">
            View my work <span className="arrow">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
