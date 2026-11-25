import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_NAME } from '../../constants/site'

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-[#1a9c68]' : 'text-[#16241f] hover:text-[#1a9c68]'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8f0ec] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#101f1a]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3cc88f] to-[#1a7a50] text-white shadow-sm">
            <Heart className="h-5 w-5 fill-current" />
          </span>
          <span>{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
          >
            <Heart className="h-4 w-4 fill-current" />
            Donate Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#e2e8e5] p-2 text-[#16241f] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e8f0ec] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#f0faf6] text-[#1a9c68]'
                      : 'text-[#16241f] hover:bg-[#f8faf9]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/donate"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-4 py-2.5 text-sm font-bold text-white"
            >
              <Heart className="h-4 w-4 fill-current" />
              Donate Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
