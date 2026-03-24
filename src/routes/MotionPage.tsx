import { motion } from 'motion/react'

const cards = [
  { title: 'Enter', text: '路由进入时渐进抬升，适合 page hero 或 card group。' },
  { title: 'Hover', text: 'hover 时做轻量位移和阴影变化，保持反馈清晰。' },
  { title: 'Compose', text: '后续可以继续叠加 layout、scroll、presence 等能力。' },
]

export function MotionPage() {
  return (
    <div className="experiment-grid">
      <div className="motion-grid">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            className="motion-card"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <span className="motion-index">0{index + 1}</span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </motion.article>
        ))}
      </div>

      <aside className="note-panel">
        <h3>Motion route ready</h3>
        <p>已经按官方推荐从 `motion/react` 引入。这个路由后面很适合继续堆交互动效、布局过渡或者页面切换。</p>
      </aside>
    </div>
  )
}
