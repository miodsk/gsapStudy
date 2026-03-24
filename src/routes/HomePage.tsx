import { Link } from 'react-router-dom'
import { useLabStore, type LabId } from '../store/labStore'

const labs: Array<{
  blurb: string
  id: LabId
  tech: string
}> = [
  {
    id: 'pixi',
    tech: 'pixi.js',
    blurb: '挂一个真实 PixiJS canvas，验证渲染和 resize 生命周期。',
  },
  {
    id: 'gsap',
    tech: 'gsap',
    blurb: '用 GSAP 驱动 DOM 动画，验证作用域与 cleanup 是否正确。',
  },
  {
    id: 'motion',
    tech: 'motion',
    blurb: '用 Motion 做声明式入场和 hover 过渡，作为 React 动效路由。',
  },
]

export function HomePage() {
  const visitCounts = useLabStore((state) => state.visitCounts)
  const lastVisited = useLabStore((state) => state.lastVisited)
  const activatedCount = Object.values(visitCounts).reduce((sum, count) => sum + count, 0)

  return (
    <section className="home-grid">
      <div className="hero-card">
        <p className="eyebrow">Project initialized</p>
        <h2 className="hero-title">依赖和三条实验路由已经接好骨架。</h2>
        <p className="hero-copy">
          现在这个项目是一个轻量前端实验场：`react-router-dom` 管路由，`zustand`
          记录激活状态，三个子路由分别承载 `pixi.js`、`gsap`、`motion`。
        </p>

        <div className="hero-stats">
          <div>
            <span className="stat-label">Activated labs</span>
            <strong>{activatedCount}/3</strong>
          </div>
          <div>
            <span className="stat-label">Last opened</span>
            <strong>{lastVisited ?? 'none yet'}</strong>
          </div>
        </div>
      </div>

      <div className="lab-grid">
        {labs.map((lab) => (
          <article key={lab.id} className="lab-card">
            <p className="lab-tech">{lab.tech}</p>
            <h3>/{lab.id}</h3>
            <p>{lab.blurb}</p>
            <div className="lab-card-footer">
              <span className="visit-pill">activated {visitCounts[lab.id]} time</span>
              <Link to={`/${lab.id}`} className="primary-link">
                Open lab
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
