import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import FlowSteps from '../components/visuals/FlowSteps.jsx'
import AppScreen from '../components/visuals/AppScreen.jsx'
import { getProject, projects } from '../data/projects.js'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return (
      <div className="container cs-notfound">
        <p className="section-index">404</p>
        <h1 className="section-title">That project isn&rsquo;t here.</h1>
        <Link to="/#work" className="text-link text-link--accent">
          Back to work <span className="arrow">→</span>
        </Link>
      </div>
    )
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug)
  const next = projects[(currentIndex + 1) % projects.length]

  return (
    <article className="cs">
      {/* Overview */}
      <header className="cs-hero container">
        <Reveal as={Link} to="/#work" className="text-link cs-hero__back" data-cursor="hover">
          ← Back to work
        </Reveal>
        <Reveal as="p" className="eyebrow" delay={1}>
          {project.meta}
        </Reveal>
        <Reveal as="h1" className="cs-hero__title" delay={1}>
          {project.name}
        </Reveal>
        <Reveal as="p" className="cs-hero__summary" delay={2}>
          {project.overview.summary}
        </Reveal>

        <Reveal className="cs-hero__meta" delay={3}>
          <div>
            <dt>Type</dt>
            <dd>{project.overview.type}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{project.overview.timeline}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.overview.role}</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>{project.overview.team}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{project.overview.tools}</dd>
          </div>
        </Reveal>

        {project.hackathon?.links && (
          <Reveal className="cs-hero__links" delay={4}>
            {project.hackathon.links.figma && (
              <a href={project.hackathon.links.figma} className="btn btn--ghost" target="_blank" rel="noreferrer">
                View in Figma <span className="arrow">→</span>
              </a>
            )}
            {project.hackathon.links.repo && (
              <a href={project.hackathon.links.repo} className="btn btn--ghost" target="_blank" rel="noreferrer">
                View repo <span className="arrow">→</span>
              </a>
            )}
          </Reveal>
        )}
      </header>

      {/* Problem */}
      <section className="section section--tight cs-block">
        <div className="container cs-block__inner">
          <Reveal as="span" className="cs-block__num">01</Reveal>
          <div>
            <Reveal as="h2" className="section-title cs-block__title" delay={1}>
              The problem
            </Reveal>
            <Reveal className="cs-problem" delay={2}>
              <div>
                <p className="cs-problem__label">What</p>
                <p>{project.problem.what}</p>
              </div>
              <div>
                <p className="cs-problem__label">Who</p>
                <p>{project.problem.who}</p>
              </div>
              <div>
                <p className="cs-problem__label">Why it mattered</p>
                <p>{project.problem.why}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Understanding the user */}
      <section className="section section--tight cs-block cs-block--alt">
        <div className="container cs-block__inner">
          <Reveal as="span" className="cs-block__num">02</Reveal>
          <div>
            <Reveal as="h2" className="section-title cs-block__title" delay={1}>
              Understanding the user
            </Reveal>
            <Reveal as="p" className="lede" delay={2}>
              {project.understanding.note}
            </Reveal>
            {project.understanding.points?.length > 0 && (
              <Reveal as="ul" className="cs-points" delay={3}>
                {project.understanding.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Defining the experience */}
      <section className="section section--tight cs-block">
        <div className="container cs-block__inner">
          <Reveal as="span" className="cs-block__num">03</Reveal>
          <div>
            <Reveal as="h2" className="section-title cs-block__title" delay={1}>
              Defining the experience
            </Reveal>
            <div className="cs-decisions">
              {project.experience.decisions.map((decision, i) => (
                <Reveal as="div" className="cs-decision" delay={(i % 3) + 1} key={decision.title}>
                  <p className="cs-decision__title">{decision.title}</p>
                  <p className="cs-decision__why">{decision.why}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Iteration */}
      <section className="section section--tight cs-block cs-block--alt">
        <div className="container cs-block__inner">
          <Reveal as="span" className="cs-block__num">04</Reveal>
          <div>
            <Reveal as="h2" className="section-title cs-block__title" delay={1}>
              Iteration
            </Reveal>
            <Reveal delay={2}>
              <FlowSteps steps={project.iteration.steps} variant="vertical" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final design */}
      <section className="section section--tight cs-block">
        <div className="container cs-block__inner">
          <Reveal as="span" className="cs-block__num">05</Reveal>
          <div>
            <Reveal as="h2" className="section-title cs-block__title" delay={1}>
              Final design
            </Reveal>
            <div className="cs-screens">
              {project.finalDesign.screens.map((screen, i) => (
                <Reveal as="figure" className="cs-screens__item" delay={(i % 3) + 1} key={i}>
                  <AppScreen variant={screen.variant} />
                  <figcaption>{screen.caption}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="section section--tight cs-block cs-block--alt">
        <div className="container cs-block__inner">
          <Reveal as="span" className="cs-block__num">06</Reveal>
          <div>
            <Reveal as="h2" className="section-title cs-block__title" delay={1}>
              Outcome
            </Reveal>
            <Reveal className="cs-outcome" delay={2}>
              <div>
                <p className="cs-problem__label">What was achieved</p>
                <p>{project.outcome.achieved}</p>
              </div>
              {project.outcome.recognition && (
                <div>
                  <p className="cs-problem__label">Recognition</p>
                  <p>{project.outcome.recognition}</p>
                </div>
              )}
              <div>
                <p className="cs-problem__label">What I learned</p>
                <p>{project.outcome.learned}</p>
              </div>
              <div>
                <p className="cs-problem__label">What I&rsquo;d improve</p>
                <p>{project.outcome.improve}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="section cs-next">
        <div className="container">
          <Reveal as="p" className="section-kicker" delay={1}>
            Next project
          </Reveal>
          <Reveal as={Link} to={`/work/${next.slug}`} className="cs-next__link" delay={2} data-cursor="hover">
            {next.name} <span className="arrow">→</span>
          </Reveal>
        </div>
      </section>
    </article>
  )
}
