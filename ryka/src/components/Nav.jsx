import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile.js'

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Journey', href: '/#journey' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  return (
    <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}>
      <Link to="/" className="nav__mark">
        {profile.name}
        <span>.</span>
      </Link>

      <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
        {LINKS.map((link) => (
          <Link key={link.label} to={link.href} className="nav__link">
            {link.label}
          </Link>
        ))}
        <a href={`mailto:${profile.email}`} className="nav__cta">
          Let&rsquo;s work together <span className="arrow">→</span>
        </a>
      </nav>

      <button
        className="nav__toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className="nav__toggle-bar"
          style={open ? { transform: 'translateY(7px) rotate(45deg)' } : undefined}
        />
        <span className="nav__toggle-bar" style={open ? { opacity: 0 } : undefined} />
        <span
          className="nav__toggle-bar"
          style={open ? { transform: 'translateY(-7px) rotate(-45deg)' } : undefined}
        />
      </button>
    </header>
  )
}
