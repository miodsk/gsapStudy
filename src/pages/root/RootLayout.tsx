import { Button } from '@/components/ui/button'
import { Outlet } from 'react-router-dom'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/pixi', label: 'Pixi' },
  { to: '/gsap', label: 'GSAP' },
  { to: '/motion', label: 'Motion' },
]

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(244,114,22,0.12),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.12),_transparent_22%),linear-gradient(180deg,_hsl(var(--background))_0%,_color-mix(in_oklab,var(--background),black_4%)_100%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-6 rounded-3xl border bg-background/80 p-5 shadow-sm backdrop-blur sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                Creative frontend study
              </p>
              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Router playground for Pixi, GSAP, and Motion.
                </h1>
                <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                  路由统一放在 `src/router`，3 个实验 layout/page 放在 `src/pages`，后面继续扩展会更顺。
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap gap-2">
              {navItems.map((item) => (
                <Button key={item.to} asChild variant="outline" className="rounded-full">
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => (isActive ? 'bg-muted' : '')}
                  >
                    {item.label}
                  </NavLink>
                </Button>
              ))}
            </nav>
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
            <span>Need another lab?</span>
            <Link to="/motion" className="font-medium text-foreground underline-offset-4 hover:underline">
              从这里继续加
            </Link>
          </div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
