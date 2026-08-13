import Reveal from '../Reveal.jsx'
import { projects } from '../../data/projects.js'

export default function MediaRecognition() {
  const featured = projects.filter((p) => p.media?.featured)

  if (!featured.length) return null

  return (
    <section className="section section--tight media-rec">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          Recognition
        </Reveal>
        <Reveal as="h2" className="section-title media-rec__title" delay={1}>
          Built beyond the classroom.
        </Reveal>

        <div className="media-rec__grid">
          {featured.map((project, i) => (
            <Reveal as="a" href={project.media.url} target="_blank" rel="noreferrer" className="media-rec__card" key={project.slug} delay={i + 1} data-cursor="hover">
              <span className="media-rec__outlet">{project.media.outlet}</span>
              <p className="media-rec__desc">{project.media.description}</p>
              <span className="text-link text-link--accent">
                Read / Watch <span className="arrow">→</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
