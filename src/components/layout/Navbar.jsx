import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_IMAGES, SITE_NAME, TRUST_NAME } from '../../constants/site'

const TOP_STRIP_TEXT = `${TRUST_NAME} (Est. 1996) • Virar, Mumbai`
const DONATE_TO = '/donate#scan-to-donate'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 focus-visible:ring-offset-white'

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const donateButtonClass = `inline-flex items-center justify-center gap-2 rounded-md bg-[#047857] px-5 py-2 text-[14px] font-bold text-white shadow-xs transition-colors duration-200 hover:bg-[#065F46] ${focusRing}`

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top strip — collapses smoothly on scroll */}
      <div
        className={`grid w-full bg-[#064E3B] transition-[grid-template-rows,opacity] duration-300 ease-out ${
          scrolled ? 'pointer-events-none grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
        }`}
        aria-hidden={scrolled}
      >
        <div className="overflow-hidden">
          <p className="flex min-h-6 items-center justify-center px-3 py-0.5 text-center text-[12px] font-medium leading-tight tracking-wide text-white">
            {TOP_STRIP_TEXT}
          </p>
        </div>
      </div>

      {/* Main navbar — full width, white, 2px green bottom border */}
      <div
        className={`w-full border-b-2 border-[#047857] bg-white transition-[height,box-shadow] duration-300 ease-out ${
          scrolled ? 'h-12 shadow-[0_6px_20px_rgba(6,78,59,0.14)]' : 'h-14 shadow-none'
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-10">
          <Link to="/" className={`inline-flex items-center rounded-sm ${focusRing}`}>
            <img
              src={SITE_IMAGES.logo}
              alt={SITE_NAME}
              className={`w-auto object-contain transition-[height] duration-300 ease-out ${
                scrolled ? 'h-9' : 'h-10'
              }`}
            />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex xl:gap-8" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex min-h-[44px] items-center px-2 text-[15px] font-bold transition-colors duration-200 ${focusRing} ${
                    isActive ? 'text-[#047857]' : 'text-[#1E293B] hover:text-[#047857]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span
                    className={
                      isActive
                        ? 'border-b-4 border-[#FBBF24] pb-0.5'
                        : 'border-b-4 border-transparent pb-0.5'
                    }
                  >
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:flex xl:justify-end">
            <Link to={DONATE_TO} className={donateButtonClass}>
              <Heart
                className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                aria-hidden="true"
              />
              Donate Now
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#cbd5d1] text-[#1E293B] transition-colors duration-200 hover:bg-[#f0faf6] xl:hidden ${focusRing}`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet menu (includes Donate button) */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-b-2 border-[#047857] bg-white shadow-[0_10px_24px_rgba(6,78,59,0.12)] xl:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-4 pt-1 sm:px-6"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center border-b border-[#e8f0ec] px-3 text-[15px] font-bold transition-colors duration-200 ${focusRing} ${
                    isActive ? 'text-[#047857]' : 'text-[#1E293B] hover:text-[#047857]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className={isActive ? 'border-b-4 border-[#FBBF24] pb-0.5' : undefined}>
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}
            <Link
              to={DONATE_TO}
              onClick={() => setMobileOpen(false)}
              className={`mt-3 w-full ${donateButtonClass}`}
            >
              <Heart
                className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                aria-hidden="true"
              />
              Donate Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
