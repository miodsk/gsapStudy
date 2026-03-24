import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { LabId } from '@/store/labStore'
import { useLabStore } from '@/store/labStore'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const labs: Array<{ id: LabId; summary: string; tech: string }> = [
  {
    id: 'pixi',
    tech: 'pixi.js',
    summary: '挂载真实 canvas，确认图形渲染、resize 和销毁流程。',
  },
  {
    id: 'gsap',
    tech: 'gsap',
    summary: '用时间轴和 context 驱动 DOM 动效，验证作用域与 cleanup。',
  },
  {
    id: 'motion',
    tech: 'motion',
    summary: '面向 React 组件的声明式动画，适合页面进场和交互反馈。',
  },
]

export function HomePage() {
  const visitCounts = useLabStore((state) => state.visitCounts)
  const lastVisited = useLabStore((state) => state.lastVisited)
  const activatedCount = Object.values(visitCounts).reduce((sum, value) => sum + value, 0)

  return (
    <section className="grid gap-4 lg:gap-6">
      <Card className="rounded-[2rem] border-border/70 bg-background/85 shadow-sm">
        <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <Badge variant="outline" className="rounded-full px-3 py-1">
              Initialized with Router + Zustand + shadcn/ui
            </Badge>
            <div className="space-y-2">
              <CardTitle className="text-3xl sm:text-4xl">
                现在首页只负责导航，3 个实验页按目录拆到 `src/pages`。
              </CardTitle>
              <CardDescription className="max-w-3xl text-sm sm:text-base">
                你后面继续加 demo、hooks、组件分层时，不需要再回头重组目录；现在的骨架已经适合继续长大。
              </CardDescription>
            </div>
          </div>

          <div className="grid min-w-44 gap-3 rounded-2xl border bg-muted/40 p-4 text-sm">
            <div className="space-y-1">
              <p className="text-muted-foreground">Activated labs</p>
              <p className="text-2xl font-semibold text-foreground">{activatedCount}/3</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Last opened</p>
              <p className="font-medium text-foreground">{lastVisited ?? 'none yet'}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {labs.map((lab) => (
          <Card key={lab.id} className="rounded-[1.75rem] border-border/70 bg-background/80 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <Badge variant="secondary" className="rounded-full">
                  {lab.tech}
                </Badge>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  /{lab.id}
                </span>
              </div>
              <CardTitle className="text-2xl">{lab.id.toUpperCase()}</CardTitle>
              <CardDescription>{lab.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
                已进入 {visitCounts[lab.id]} 次
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full rounded-full">
                <Link to={`/${lab.id}`}>
                  Open lab
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
