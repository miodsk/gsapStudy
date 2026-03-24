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
    let isDisposed = false

    const setup = async () => {
      await app.init({
        antialias: true,
        backgroundAlpha: 0,
        resizeTo: host,
      })

      if (isDisposed) {
        app.destroy(true)
        return
      }

      host.appendChild(app.canvas)
      app.canvas.className = 'pixi-canvas'
      app.canvas.setAttribute('aria-label', 'Pixi canvas preview')

      const ring = new Graphics().circle(0, 0, 108).stroke({
        color: '#ffd7ba',
        alpha: 0.36,
        width: 2,
      })
      const orb = new Graphics().circle(0, 0, 64).fill('#ff8a3d')
      const spark = new Graphics().roundRect(-18, -18, 36, 36, 12).fill('#fff7ed')

      app.stage.addChild(ring)
      app.stage.addChild(orb)
      app.stage.addChild(spark)

      app.ticker.add((ticker) => {
        const time = ticker.lastTime / 1000
        const centerX = app.screen.width * 0.5
        const centerY = app.screen.height * 0.5

        ring.x = centerX
        ring.y = centerY
        ring.rotation = time * 0.2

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
      isDisposed = true
      app.destroy(true)
    }
  }, [])

  return (
    <div className="experiment-grid">
      <div className="canvas-panel">
        <div ref={hostRef} className="pixi-host" />
      </div>

      <aside className="note-panel">
        <h3>Pixi route ready</h3>
        <p>使用 `Application.init()` + `resizeTo` 挂载到容器，后续你可以继续往这里塞 sprite、shader 或 game loop。</p>
      </aside>
    </div>
  )
}
