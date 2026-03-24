import { useEffect } from 'react'
import { Link, Outlet } from 'react-router-dom'
import type { LabId } from '../store/labStore'
import { useLabStore } from '../store/labStore'

interface LabLayoutProps {
  accent: string
  description: string
  label: string
  lab: LabId
}

const captions: Record<LabId, string> = {
  pixi: 'Canvas renderer · particles · scene graph',
  gsap: 'Timeline engine · transform choreography',
  motion: 'Declarative React animation · layout transitions',
}

export function LabLayout({ accent, description, label, lab }: LabLayoutProps) {
  const registerVisit = useLabStore((state) => state.registerVisit)
  const lastVisited = useLabStore((state) => state.lastVisited)

  useEffect(() => {
    registerVisit(lab)
  }, [lab, registerVisit])

  return (
    <section className="lab-shell" style={{ '--lab-accent': accent } as React.CSSProperties}>
      <div className="lab-intro">
        <Link to="/" className="back-link">
          Back home
        </Link>
        <p className="lab-caption">{captions[lab]}</p>
        <h2 className="lab-title">{label} layout</h2>
        <p className="lab-description">{description}</p>
        <div className="lab-badge-row">
          <span className="lab-badge">route: /{lab}</span>
          <span className="lab-badge">last opened: {lastVisited ?? 'none'}</span>
        </div>
      </div>

      <div className="lab-stage">
        <Outlet />
      </div>
    </section>
  )
}
