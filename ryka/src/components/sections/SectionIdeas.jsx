import Reveal from '../Reveal.jsx'
import SlideAbstract from '../visuals/SlideAbstract.jsx'
import { presentations } from '../../data/presentations.js'

export default function SectionIdeas() {
  return (
    <section className="section" id="ideas">
      <div className="container">
        <div className="section-head section-head--wide">
          <Reveal as="span" className="section-index">
            05 — Ideas, Designed to Be Seen
          </Reveal>

          <Reveal as="h2" className="section-title" delay={1}>
            I turn ideas into presentations people want to look at.
          </Reveal>

          <Reveal as="p" className="lede" delay={2}>
            I enjoy taking ideas and turning them into visual stories — from hackathon pitches
            and thesis defenses to presentations built to explain, persuade, and leave an
            impression.
          </Reveal>
        </div>

        <div className="ideas__grid">
          {presentations.map((deck, i) => (
            <Reveal
              as="article"
              className="ideas__card"
              delay={(i % 3) + 1}
              key={deck.title}
            >
              <div className="ideas__slides">
                {deck.slides.map((layout, j) => (
                  <SlideAbstract
                    layout={layout}
                    key={j}
                    className="ideas__slide"
                  />
                ))}
              </div>

              <p className="ideas__context">
                {deck.context}
              </p>

              <h3 className="ideas__title">
                {deck.title}
              </h3>

              <p className="ideas__goal">
                {deck.goal}
              </p>

              <a
                href={deck.link}
                className="text-link text-link--accent"
                data-cursor="hover"
                target={deck.link !== '#' ? '_blank' : undefined}
                rel={deck.link !== '#' ? 'noreferrer' : undefined}
              >
                View presentation <span className="arrow">→</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}