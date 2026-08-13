import Reveal from '../Reveal.jsx'
import CodeAbstract from '../visuals/CodeAbstract.jsx'

const LESSONS = [
  {
    n: '01',
    title: 'Feasibility',
    desc: 'Understanding what is technically realistic — and designing with that reality in mind, not against it.',
  },
  {
    n: '02',
    title: 'Systems',
    desc: 'Understanding reusable components and consistency, and how one inconsistent screen ripples into real engineering cost.',
  },
  {
    n: '03',
    title: 'Collaboration',
    desc: 'Working closely with designers, engineers, and product stakeholders — and translating between all three.',
  },
  {
    n: '04',
    title: 'Implementation',
    desc: 'Seeing how small design decisions — spacing, states, edge cases — directly affect development effort.',
  },
  {
    n: '05',
    title: 'Product Thinking',
    desc: 'Understanding that good design has to work in the real world: with real data, real constraints, real users.',
  },
]

export default function SectionEngineer() {
  return (
    <section className="section section--dark" id="engineer">
      <div className="container engineer__grid">
        <div>
          <Reveal as="span" className="section-index">
            03 — The Engineer
          </Reveal>
          <Reveal as="h2" className="section-title" delay={1}>
            Then I learned how to bring it to life.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            My transition into frontend engineering taught me what happens after a design leaves
            Figma. I currently work as a <strong>Frontend Engineer at Samsung R&amp;D Institute
            Philippines</strong>, where I build and maintain production software alongside
            engineers and designers.
          </Reveal>
          <Reveal as="p" className="lede engineer__note" delay={2}>
            Some of the work I do is confidential, so screenshots and product details aren&rsquo;t
            shown here — what follows is what the experience taught me, not what I built.
          </Reveal>

          <Reveal as="ol" className="lessons" delay={3}>
            {LESSONS.map((lesson) => (
              <li className="lessons__item" key={lesson.n}>
                <span className="lessons__n">{lesson.n}</span>
                <div>
                  <p className="lessons__title">{lesson.title}</p>
                  <p className="lessons__desc">{lesson.desc}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal className="engineer__visual" delay={2}>
          <CodeAbstract />
          <p className="engineer__visual-caption">
            An abstracted, non-confidential representation of day-to-day work — not real code.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
