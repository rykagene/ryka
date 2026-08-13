import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    const dot = dotRef.current
    let x = 0
    let y = 0

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }

    const onEnter = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        dot.classList.add('is-active')
      }
    }
    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        dot.classList.remove('is-active')
      }
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
    }
  }, [])

  return <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
}
