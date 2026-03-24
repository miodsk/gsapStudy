import { LabLayout } from '../shared/LabLayout'

export function MotionLayout() {
  return (
    <LabLayout
      lab="motion"
      label="Motion"
      accentClassName="bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_30%),linear-gradient(135deg,_hsl(var(--background))_0%,_rgba(59,130,246,0.05)_100%)]"
      description="这个 layout 适合组件级交互动效，默认子页已经按 `motion/react` 的写法放了入场和 hover 示例。"
    />
  )
}
