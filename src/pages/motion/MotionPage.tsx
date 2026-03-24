import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'motion/react'

const cards = [
  { title: 'Enter', text: '路由进入时做渐进抬升，适合 hero 和列表卡片。' },
  { title: 'Hover', text: 'hover 时微位移和阴影变化，反馈清晰但不过度。' },
  { title: 'Compose', text: '后续可以继续叠加 layout、presence、scroll 等能力。' },
]

export function MotionPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <Card className="h-full rounded-[1.75rem] border-border/70 bg-background/80 shadow-sm">
              <CardHeader>
                <Badge variant="outline" className="w-fit rounded-full">
                  0{index + 1}
                </Badge>
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{card.text}</CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="rounded-[1.75rem] border-border/70 bg-background/80 shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Badge className="rounded-full bg-blue-600 text-white">motion</Badge>
            <Badge variant="outline" className="rounded-full">
              motion/react
            </Badge>
          </div>
          <CardTitle>Motion route ready</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          这里已经按官方推荐从 `motion/react` 引入，后续很适合继续做页面切换、布局动画和手势反馈。
        </CardContent>
      </Card>
    </div>
  )
}
