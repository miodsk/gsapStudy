import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/pixi', label: 'Pixi' },
  { to: '/gsap', label: 'GSAP' },
  { to: '/motion', label: 'Motion' },
]

export function RootLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Creative Frontend Study</p>
          <h1 className="brand">Router sandbox with real animation labs.</h1>
        </div>

        <nav className="topnav" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'topnav-link topnav-link-active' : 'topnav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-frame">
        <Outlet />
      </main>
    </div>
  )
}
