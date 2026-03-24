import { LabLayout } from '../shared/LabLayout'

export function PixiLayout() {
  return (
    <LabLayout
      lab="pixi"
      label="Pixi"
      accentClassName="bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.16),_transparent_30%),linear-gradient(135deg,_hsl(var(--background))_0%,_rgba(249,115,22,0.06)_100%)]"
      description="这个 layout 预留给高性能 2D 渲染实验，默认子页已经挂了一个会自动 resize 的 PixiJS 画布。"
    />
  )
}
