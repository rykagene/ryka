import { Link } from 'react-router-dom'
import AppScreen from './visuals/AppScreen.jsx'
import Reveal from './Reveal.jsx'

export default function ProjectCard({ project, index = 0, showStory = false }) {
  const { slug, name, meta, blurb, screen = 'feed', featured, story } = project

  return (
    <Reveal as="article" className="pcard" delay={(index % 3) + 1}>
      <Link to={`/work/${slug}`} className="pcard__link" data-cursor="hover">
        <div className="pcard__visual">
          <AppScreen variant={screen} badge={featured ? 'Featured' : undefined} />
        </div>
        <div className="pcard__body">
          <p className="pcard__meta">{meta}</p>
          <h3 className="pcard__name">{name}</h3>
          <p className="pcard__blurb">{blurb}</p>

          {showStory && story && (
            <ol className="story-strip">
              {story.map((step, i) => (
                <li key={step.label}>
                  <span className="story-strip__label">{step.label}</span>
                  {i < story.length - 1 && <span className="story-strip__arrow">→</span>}
                </li>
              ))}
            </ol>
          )}

          <span className="text-link text-link--accent pcard__cta">
            View case study <span className="arrow">→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
