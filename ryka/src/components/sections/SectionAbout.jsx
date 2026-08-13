import Reveal from '../Reveal.jsx'

const TOOLS = ['Figma', 'FigJam', 'HTML/CSS', 'JavaScript', 'React', 'Git']

const FACTS = [
  { label: 'Currently', value: 'Lead Engineer (Frontend) at Samsung R&D Institute Philippines' },
  { label: 'Experience', value: 'Frontend development + UX / Product design + Project Management' },
  { label: 'Background', value: 'Community Exposure and Engagement → Hackathons → UX → Engineering' },
]

export default function SectionAbout() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="section-head">
          <Reveal as="span" className="section-index">
            06 — A little more about me
          </Reveal>
          <Reveal as="p" className="lede" delay={1}>
            I&rsquo;m drawn to problems that don&rsquo;t have an obvious owner — the messy ones stuck between
            design and engineering where someone has to hold both. That&rsquo;s where I&rsquo;m happiest. And honestly?
            I love talking through ideas. Give me a whiteboard and an ambitious concept, and I&rsquo;ll design it,
            build it, and talk your ear off convincing you why it matters.
          </Reveal>
        </div>

        <Reveal as="dl" className="about__facts" delay={2}>
          {FACTS.map((fact) => (
            <div className="about__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div className="about__fact">
            <dt>Tools</dt>
            <dd>
              <span className="chip-row about__tools">
                {TOOLS.map((tool) => (
                  <span className="chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </span>
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
