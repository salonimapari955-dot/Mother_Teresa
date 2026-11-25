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
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-base font-extrabold tracking-tight text-[#101f1a] sm:text-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3cc88f] to-[#1a7a50] text-white shadow-xs">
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
            to="/donate#scan-to-donate"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:opacity-95"
          >
            <Heart className="h-4 w-4 fill-current" />
            Donate Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e8e5] text-[#16241f] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e8f0ec] bg-white px-4 py-4 sm:px-6 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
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
              to="/donate#scan-to-donate"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-4 py-3 text-sm font-bold text-white"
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
