const LAYOUTS = {
  title: (accent) => (
    <div className="slide__inner slide__inner--title">
      <span className="slide__kicker" style={{ background: accent }} />
      <span className="wf__bar" style={{ width: '70%', height: 14 }} />
      <span className="wf__bar" style={{ width: '45%', height: 9, opacity: 0.5 }} />
    </div>
  ),
  split: (accent) => (
    <div className="slide__inner slide__inner--split">
      <div className="slide__col">
        <span className="wf__bar" style={{ width: '80%', height: 10 }} />
        <span className="wf__bar" style={{ width: '60%', height: 8, opacity: 0.5 }} />
        <span className="wf__bar" style={{ width: '68%', height: 8, opacity: 0.5 }} />
      </div>
      <div className="slide__col slide__col--art" style={{ background: `${accent}22` }}>
        <span style={{ background: accent }} />
      </div>
    </div>
  ),
  stat: (accent) => (
    <div className="slide__inner slide__inner--stat">
      <span className="slide__bignum" style={{ color: accent }}>
        %
      </span>
      <span className="wf__bar" style={{ width: '50%', height: 9, opacity: 0.5 }} />
    </div>
  ),
  diagram: (accent) => (
    <div className="slide__inner slide__inner--diagram">
      {[0, 1, 2].map((i) => (
        <span className="slide__node" key={i} style={{ borderColor: accent }} />
      ))}
    </div>
  ),
}

export default function SlideAbstract({ layout = 'title', accent = 'var(--accent)', className = '' }) {
  const render = LAYOUTS[layout] || LAYOUTS.title
  return <div className={`wf slide ${className}`}>{render(accent)}</div>
}
