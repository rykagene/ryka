import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import FlowSteps from '../visuals/FlowSteps.jsx'

const PROGRESSION = [
  { label: 'Hackathons' },
  { label: 'UX' },
  { label: 'Engineering' },
  { label: 'Product' },
]

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <Reveal as="p" className="eyebrow">
          UX Designer <span aria-hidden="true">+</span> Frontend Engineer
        </Reveal>

        <Reveal as="h1" className="hero__title" delay={1}>
          I&rsquo;ve always been a builder.
        </Reveal>

        <Reveal as="p" className="hero__lede" delay={2}>
          Hackathons taught me to solve. UX taught me to understand. Engineering taught me to
          build. Now, I bring all three together.
        </Reveal>

        <Reveal as="p" className="hero__intro" delay={3}>
          I&rsquo;m a UX Designer and Frontend Engineer who enjoys turning complex problems into
          simple, useful experiences. My journey started with hackathons in college, evolved
          through UX and product design, and eventually led me into professional frontend
          engineering.
        </Reveal>

        <Reveal as="div" className="hero__actions" delay={4}>
          <Link to="#work" className="btn btn--primary">
            View my work <span className="arrow">→</span>
          </Link>
          <Link to="#journey" className="btn btn--ghost">
            About my journey <span className="arrow">→</span>
          </Link>
        </Reveal>
      </div>

      <Reveal as="div" className="hero__progression" delay={4}>
        <div className="container">
          <FlowSteps steps={PROGRESSION} variant="compact" />
        </div>
      </Reveal>
    </section>
  )
}
