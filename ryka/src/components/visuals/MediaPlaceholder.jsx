export default function MediaPlaceholder({ label = 'Add image', ratio = '4 / 3', className = '' }) {
  return (
    <div className={`media-placeholder ${className}`} style={{ aspectRatio: ratio }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="8" cy="10" r="1.6" stroke="currentColor" strokeWidth="1.3" />
        <path d="M4 16.5L9 12l3.5 3 3-2.5L20 16.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{label}</span>
    </div>
  )
}
