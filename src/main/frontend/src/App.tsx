import { NavLink, Outlet } from 'react-router-dom'

function navClass({ isActive }: { isActive: boolean }) {
  return `hover:underline ${isActive ? 'text-blue-600 font-medium' : ''}`
}

export default function App() {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr]">
      <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-zinc-900/60 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-6">
          <h1 className="text-xl font-semibold">Junie Beer Service</h1>
          <nav className="flex items-center gap-4 text-sm">
            <NavLink className={navClass} to="/">Home</NavLink>
            <NavLink className={navClass} to="/beers">Beers</NavLink>
            <NavLink className={navClass} to="/customers">Customers</NavLink>
            <NavLink className={navClass} to="/orders">Orders</NavLink>
          </nav>
        </div>
      </header>
      <div className="grid md:grid-cols-[240px_1fr]">
        <aside className="hidden md:block border-r p-4 dark:border-zinc-800">
          <div className="text-xs uppercase text-zinc-500 mb-2">Navigation</div>
          <ul className="space-y-2 text-sm">
            <li><NavLink className={navClass} to="/beers">Beers</NavLink></li>
            <li><NavLink className={navClass} to="/customers">Customers</NavLink></li>
            <li><NavLink className={navClass} to="/orders">Orders</NavLink></li>
          </ul>
        </aside>
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
