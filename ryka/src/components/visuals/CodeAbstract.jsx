const LINES = [
  [{ w: 18 }, { w: 10, tone: 'accent' }, { w: 26 }],
  [{ w: 6 }, { w: 34, tone: 'soft' }],
  [{ w: 6 }, { w: 14, tone: 'accent' }, { w: 20 }, { w: 12, tone: 'soft' }],
  [{ w: 6 }, { w: 22 }],
  [{ w: 0 }],
  [{ w: 18 }, { w: 10, tone: 'accent' }, { w: 14 }],
  [{ w: 6 }, { w: 30, tone: 'soft' }],
  [{ w: 6 }, { w: 16 }, { w: 10, tone: 'accent' }],
]

export default function CodeAbstract({ className = '' }) {
  return (
    <div className={`wf wf--dark code-abstract ${className}`}>
      <div className="code-abstract__bar">
        <span />
        <span />
        <span />
      </div>
      <div className="code-abstract__body">
        {LINES.map((line, i) => (
          <div className="code-abstract__line" key={i}>
            {line.map((seg, j) =>
              seg.w ? (
                <span
                  key={j}
                  className={`code-abstract__tok ${seg.tone ? `is-${seg.tone}` : ''}`}
                  style={{ width: `${seg.w}%` }}
                />
              ) : null
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
