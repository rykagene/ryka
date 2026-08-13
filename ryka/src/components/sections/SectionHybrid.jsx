import Reveal from '../Reveal.jsx'

const FRAMEWORK = [
  { label: 'User', question: 'What do people need?' },
  { label: 'Design', question: 'How should the experience work?' },
  { label: 'Technology', question: 'How can we actually build it?' },
  { label: 'Product', question: 'How can we make it valuable?' },
]

export default function SectionHybrid() {
  return (
    <section className="section hybrid" id="hybrid">
      <div className="container">
        <div className="section-head section-head--wide">
          <Reveal as="span" className="section-index">
            04 — Where UX Meets Engineering
          </Reveal>
          <Reveal as="h2" className="section-title hybrid__title" delay={1}>
            Design it. Understand it. Build it.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            My experience across hackathons, UX, and frontend development lets me approach
            product problems from multiple angles at once — the user, the designer, and the
            engineer.
          </Reveal>
        </div>

        <div className="hybrid__framework">
          {FRAMEWORK.map((step, i) => (
            <Reveal as="div" className="hybrid__node" delay={i + 1} key={step.label}>
              <span className="hybrid__index">{String(i + 1).padStart(2, '0')}</span>
              <p className="hybrid__label">{step.label}</p>
              <p className="hybrid__question">{step.question}</p>
              {i < FRAMEWORK.length - 1 && <span className="hybrid__connector" aria-hidden="true" />}
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="hybrid__closer" delay={4}>
          Most people can do one of these well. Fewer can move fluidly between all three —
          that&rsquo;s the gap I try to close on every product I touch.
        </Reveal>
      </div>
    </section>
  )
}
