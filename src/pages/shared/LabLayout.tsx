import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { LabId } from '@/store/labStore'
import { useLabStore } from '@/store/labStore'
import { useEffect } from 'react'
import { Link, Outlet } from 'react-router-dom'

interface LabLayoutProps {
  accentClassName: string
  description: string
  label: string
  lab: LabId
}

const captions: Record<LabId, string> = {
  pixi: 'Canvas renderer · scene graph · particles',
  gsap: 'Timeline engine · transforms · cleanup',
  motion: 'React animation · entry states · hover',
}

export function LabLayout({ accentClassName, description, label, lab }: LabLayoutProps) {
  const registerVisit = useLabStore((state) => state.registerVisit)
  const lastVisited = useLabStore((state) => state.lastVisited)

  useEffect(() => {
    registerVisit(lab)
  }, [lab, registerVisit])

  return (
    <section className="grid gap-4 lg:gap-6">
      <div className={`overflow-hidden rounded-[2rem] border bg-background/85 shadow-sm ${accentClassName}`}>
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="rounded-full bg-background/80">
                {captions[lab]}
              </Badge>
              <Badge variant="secondary" className="rounded-full">
                route: /{lab}
              </Badge>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{label} layout</h2>
              <p className="max-w-3xl text-sm text-muted-foreground sm:text-base">{description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Badge variant="outline" className="rounded-full bg-background/80 px-3 py-1">
              last opened: {lastVisited ?? 'none'}
            </Badge>
            <Button asChild variant="outline" className="rounded-full bg-background/80">
              <Link to="/">Back home</Link>
            </Button>
          </div>
        </div>
      </div>

      <Outlet />
    </section>
  )
}
