import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Application, Graphics } from 'pixi.js'
import { useEffect, useRef } from 'react'

export function PixiPage() {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current

    if (!host) {
      return
    }

    const app = new Application()
    let disposed = false
    let initialized = false

    const setup = async () => {
      await app.init({
        antialias: true,
        backgroundAlpha: 0,
        resizeTo: host,
      })
      initialized = true

      if (disposed) {
        app.destroy(true)
        return
      }

      host.appendChild(app.canvas)
      app.canvas.className = 'block h-full w-full'
      app.canvas.setAttribute('aria-label', 'Pixi canvas preview')

      const ring = new Graphics().circle(0, 0, 108).stroke({
        color: '#fed7aa',
        alpha: 0.4,
        width: 2,
      })
      const orb = new Graphics().circle(0, 0, 64).fill('#f97316')
      const spark = new Graphics().roundRect(-18, -18, 36, 36, 12).fill('#ffedd5')

      app.stage.addChild(ring, orb, spark)

      app.ticker.add((ticker) => {
        const time = ticker.lastTime / 1000
        const centerX = app.screen.width * 0.5
        const centerY = app.screen.height * 0.5

        ring.x = centerX
        ring.y = centerY
        ring.rotation = time * 0.18

        orb.x = centerX + Math.sin(time * 1.4) * 42
        orb.y = centerY + Math.cos(time * 1.1) * 26
        orb.scale.set(1 + Math.sin(time * 2.2) * 0.08)

        spark.x = centerX + Math.cos(time * 2.2) * 118
        spark.y = centerY + Math.sin(time * 1.7) * 84
        spark.rotation = time * 0.8
      })
    }

    void setup()

    return () => {
      disposed = true

      if (initialized) {
        app.destroy(true)
      }
    }
  }, [])

  return (
    <div className="grid gap-4 xl:grid-cols-[1.5fr_0.8fr]">
      <Card className="rounded-[1.75rem] border-border/70 bg-background/80 shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Badge className="rounded-full">pixi.js</Badge>
            <Badge variant="outline" className="rounded-full">
              resizeTo host
            </Badge>
          </div>
          <CardTitle>Canvas preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            ref={hostRef}
            className="min-h-[320px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.32),_transparent_38%),linear-gradient(135deg,_#2f2116_0%,_#1f1a17_45%,_#271d17_100%)] sm:min-h-[380px]"
          />
        </CardContent>
      </Card>

      <Card className="rounded-[1.75rem] border-border/70 bg-background/80 shadow-sm">
        <CardHeader>
          <CardTitle>What is ready</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>已经接好 `Application.init()`、DOM 挂载、自动 resize 和 unmount destroy。</p>
          <p>后面你可以在这个目录继续加 sprite、viewport、ticker 或游戏循环。</p>
        </CardContent>
      </Card>
    </div>
  )
}
