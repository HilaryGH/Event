import { Link, NavLink } from 'react-router-dom'

const linkBase =
  'text-sm font-medium text-slate-300 hover:text-white transition-colors'

const activeLink = 'text-white border-b border-indigo-400 pb-1'

const Navbar = () => {
  return (
    <nav className="border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-sky-400 to-fuchsia-500 shadow-md shadow-indigo-500/40">
            <span className="text-xs font-semibold tracking-tight text-white">
              ET
            </span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-50">
            EventTrack
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkBase} hidden sm:inline-block ${
                isActive ? activeLink : ''
              }`
            }
          >
            Events
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? activeLink : ''}`
            }
          >
            Admin
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

