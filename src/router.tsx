import { createBrowserRouter } from 'react-router-dom'
import { GsapLayout } from './routes/GsapLayout'
import { GsapPage } from './routes/GsapPage'
import { HomePage } from './routes/HomePage'
import { MotionLayout } from './routes/MotionLayout'
import { MotionPage } from './routes/MotionPage'
import { PixiLayout } from './routes/PixiLayout'
import { PixiPage } from './routes/PixiPage'
import { RootLayout } from './routes/RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'pixi',
        element: <PixiLayout />,
        children: [
          {
            index: true,
            element: <PixiPage />,
          },
        ],
      },
      {
        path: 'gsap',
        element: <GsapLayout />,
        children: [
          {
            index: true,
            element: <GsapPage />,
          },
        ],
      },
      {
        path: 'motion',
        element: <MotionLayout />,
        children: [
          {
            index: true,
            element: <MotionPage />,
          },
        ],
      },
    ],
  },
])
