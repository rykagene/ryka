import Reveal from '../Reveal.jsx'
import { credentials } from '../../data/credentials.js'

export default function Credentials() {
  return (
    <section className="section section--tight credentials">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          Recognition &amp; Credentials
        </Reveal>

        <ol className="credentials__list">
          {credentials.map((item, i) => (
            <Reveal as="li" className="credentials__item" delay={(i % 4) + 1} key={item.title}>
              <span className="credentials__year">{item.year}</span>
              <span className="credentials__kind chip">{item.kind}</span>
              <span className="credentials__title">
                {item.title}
                {item.note && <span className="credentials__note"> — {item.note}</span>}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
