import gsap from 'gsap'
import { useEffect, useRef } from 'react'

const meters = ['Routing shell', 'Scoped animation', 'Cleanup safe']
const chips = ['timeline', 'transform', 'stagger']

export function GsapPage() {
  const scopeRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const scope = scopeRef.current

    if (!scope) {
      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        '.gsap-meter-fill',
        { opacity: 0.2, scaleX: 0.2 },
        {
          delay: 0.1,
          duration: 1,
          ease: 'power4.out',
          opacity: 1,
          scaleX: 1,
          stagger: 0.1,
          transformOrigin: 'left center',
        },
      )

      gsap.fromTo(
        '.gsap-chip',
        { opacity: 0, y: 18 },
        {
          delay: 0.25,
          duration: 0.72,
          ease: 'power3.out',
          opacity: 1,
          y: 0,
          stagger: 0.08,
        },
      )
    }, scope)

    return () => {
      context.revert()
    }
  }, [])

  return (
    <div ref={scopeRef} className="experiment-grid">
      <div className="demo-panel">
        <h3>Scoped GSAP demo</h3>
        <div className="meter-stack">
          {meters.map((meter) => (
            <div key={meter} className="meter-card">
              <span>{meter}</span>
              <div className="gsap-meter-track">
                <div className="gsap-meter-fill" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="note-panel">
        <h3>GSAP route ready</h3>
        <div className="chip-row">
          {chips.map((chip) => (
            <span key={chip} className="gsap-chip">
              {chip}
            </span>
          ))}
        </div>
        <p>这里已经通过 `gsap.context()` 做好了作用域和卸载清理，后续接 timeline 或 scroll 动画会比较顺手。</p>
      </aside>
    </div>
  )
}
