import { createBrowserRouter } from 'react-router-dom'
import { GsapLayout } from '../pages/gsap/GsapLayout'
import GsapPage from '../pages/gsap/GsapPage'
import { HomePage } from '../pages/home/HomePage'
import { MotionLayout } from '../pages/motion/MotionLayout'
import { MotionPage } from '../pages/motion/MotionPage'
import { PixiLayout } from '../pages/pixi/PixiLayout'
import { PixiPage } from '../pages/pixi/PixiPage'
import { RootLayout } from '../pages/root/RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: 'pixi',
        Component: PixiLayout,
        children: [
          {
            index: true,
            Component: PixiPage,
          },
        ],
      },
      {
        path: 'gsap',
        Component: GsapLayout,
        children: [
          {
            index: true,
            Component: GsapPage,
          },
        ],
      },
      {
        path: 'motion',
        Component: MotionLayout,
        children: [
          {
            index: true,
            Component: MotionPage,
          },
        ],
      },
    ],
  },
])
