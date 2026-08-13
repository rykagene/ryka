import Reveal from '../Reveal.jsx'
import ProjectCard from '../ProjectCard.jsx'
import { projects } from '../../data/projects.js'

const TRAITS = [
  'Rapid problem solving',
  'Ideation',
  'Product thinking',
  'Prototyping',
  'Collaboration',
  'Pitching',
  'Building MVPs',
  'Working under constraints',
]

export default function SectionBuilder() {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head section-head--wide">
          <Reveal as="span" className="section-index">
            01 — The Builder
          </Reveal>
          <Reveal as="h2" className="section-title" delay={1}>
            It started with hackathons.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            Before I had a job title in UX or engineering, I was already building products.
            Throughout college, I kept showing up to hackathons — not for the prizes, but because
            they were the fastest way to turn an idea into something real.
          </Reveal>
        </div>

        <Reveal className="chip-row builder__traits" delay={2}>
          {TRAITS.map((trait) => (
            <span className="chip" key={trait}>
              {trait}
            </span>
          ))}
        </Reveal>

        <div className="pgrid">
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.slug} showStory />
          ))}
        </div>

        <Reveal as="p" className="builder__closer" delay={2}>
          Every one of these projects followed the same arc: a real problem, a fast idea, a rough
          build, and a pitch to defend it. That loop — <strong>problem → concept → prototype →
          product</strong> — became the foundation for how I still approach design today.
        </Reveal>
      </div>
    </section>
  )
}
