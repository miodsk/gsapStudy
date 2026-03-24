import { LabLayout } from '../shared/LabLayout'

export function GsapLayout() {
  return (
    <LabLayout
      lab="gsap"
      label="GSAP"
      accentClassName="bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_28%),linear-gradient(135deg,_hsl(var(--background))_0%,_rgba(16,185,129,0.05)_100%)]"
      description="这个 layout 适合做时间轴、滚动和元素编排实验，默认子页已经放了一组带 cleanup 的 GSAP 动画。"
    />
  )
}
