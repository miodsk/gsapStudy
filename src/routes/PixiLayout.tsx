import { LabLayout } from './LabLayout'

export function PixiLayout() {
  return (
    <LabLayout
      lab="pixi"
      label="Pixi"
      accent="#ff8a3d"
      description="这个 layout 预留给高性能 2D 渲染实验，当前默认子页会挂载一个可自适应的 PixiJS 场景。"
    />
  )
}
