const VARIANTS = {
  feed: (accent) => (
    <>
      <div className="as__nav">
        <span className="wf__bar" style={{ width: '34%', height: 10 }} />
        <span className="as__dot" style={{ background: accent }} />
      </div>
      <div className="as__hero" />
      <div className="as__row">
        <span className="wf__bar" style={{ width: '58%', height: 12 }} />
        <span className="wf__bar" style={{ width: '30%', height: 12, opacity: 0.5 }} />
      </div>
      <div className="as__cards">
        <span className="as__card" />
        <span className="as__card" />
        <span className="as__card" style={{ background: accent, opacity: 0.14 }} />
      </div>
    </>
  ),
  form: (accent) => (
    <>
      <div className="as__nav">
        <span className="wf__bar" style={{ width: '26%', height: 10 }} />
      </div>
      <div className="as__field" />
      <div className="as__field" />
      <div className="as__field" style={{ width: '60%' }} />
      <div className="as__row" style={{ marginTop: 'auto' }}>
        <span className="as__btn" style={{ background: accent }} />
        <span className="wf__bar" style={{ width: '20%', height: 10, opacity: 0.5 }} />
      </div>
    </>
  ),
  dashboard: (accent) => (
    <>
      <div className="as__nav">
        <span className="wf__bar" style={{ width: '20%', height: 10 }} />
        <span className="wf__bar" style={{ width: '14%', height: 10, opacity: 0.4 }} />
      </div>
      <div className="as__stats">
        <span className="as__stat" />
        <span className="as__stat" style={{ borderColor: accent }} />
        <span className="as__stat" />
      </div>
      <div className="as__chart">
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" width="100%" height="100%">
          <polyline
            points="0,45 25,38 50,42 75,20 100,28 125,14 150,22 175,8 200,16"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </>
  ),
  detail: (accent) => (
    <>
      <div className="as__nav">
        <span className="wf__bar" style={{ width: '30%', height: 10 }} />
      </div>
      <div className="as__hero" style={{ height: '38%' }} />
      <div className="as__row">
        <span className="wf__bar" style={{ width: '70%', height: 14 }} />
      </div>
      <div className="as__row">
        <span className="wf__bar" style={{ width: '90%', height: 9, opacity: 0.5 }} />
        <span className="wf__bar" style={{ width: '75%', height: 9, opacity: 0.5 }} />
      </div>
      <div className="as__row" style={{ marginTop: 'auto' }}>
        <span className="as__btn" style={{ background: accent, width: '38%' }} />
      </div>
    </>
  ),
}

export default function AppScreen({ variant = 'feed', accent = 'var(--accent)', dark = false, badge, className = '' }) {
  const render = VARIANTS[variant] || VARIANTS.feed

  return (
    <div className={`wf as__frame ${dark ? 'wf--dark' : ''} ${className}`}>
      {badge && <span className="wf-badge">{badge}</span>}
      <div className="as__screen">{render(accent)}</div>
    </div>
  )
}
