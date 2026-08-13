export default function FlowSteps({ steps, className = '', variant = 'row' }) {
  return (
    <ol className={`flow flow--${variant} ${className}`}>
      {steps.map((step, i) => (
        <li className="flow__step" key={step.label || i}>
          <div className="flow__node">
            <span className="flow__index">{String(i + 1).padStart(2, '0')}</span>
            <span className="flow__label">{step.label}</span>
            {step.note && <span className="flow__note">{step.note}</span>}
          </div>
          {i < steps.length - 1 && (
            <span className="flow__connector" aria-hidden="true">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
