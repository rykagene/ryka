import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import FlowSteps from '../visuals/FlowSteps.jsx'
import { projects } from '../../data/projects.js'

const FOCUS = [
  'User needs',
  'Problem definition',
  'Research',
  'User flows',
  'Information architecture',
  'Wireframing',
  'Prototyping',
  'Usability',
  'Interaction design',
  'Visual hierarchy',
  'Design rationale',
]

const PROCESS = [
  { label: 'Research' },
  { label: 'Flows & IA' },
  { label: 'Wireframes' },
  { label: 'Prototype' },
  { label: 'Usability pass' },
]

export default function SectionDesigner() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <div className="section-head section-head--wide">
          <Reveal as="span" className="section-index">
            02 — The Designer
          </Reveal>
          <Reveal as="h2" className="section-title" delay={1}>
            Then I became interested in the &ldquo;why.&rdquo;
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            Building taught me how to make things. UX taught me what is worth making. Hackathons
            got me comfortable moving fast — UX taught me to slow down just enough to ask who I
            was building for, and why it mattered to them.
          </Reveal>
        </div>

        <Reveal className="chip-row designer__focus" delay={2}>
          {FOCUS.map((item) => (
            <span className="chip" key={item}>
              {item}
            </span>
          ))}
        </Reveal>

        <Reveal className="designer__process" delay={3}>
          <p className="designer__process-label">How I approach a design problem</p>
          <FlowSteps steps={PROCESS} variant="compact" />
        </Reveal>

        <Reveal as="div" className="designer__callout" delay={3}>
          <p>
            The same projects that started as hackathon sprints became the deepest case studies
            in how I practice UX — problem framing, flows, iteration, and rationale, not just
            polished screens.
          </p>
          <ul className="designer__case-links">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link to={`/work/${project.slug}`} className="text-link text-link--accent" data-cursor="hover">
                  {project.name} case study <span className="arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
