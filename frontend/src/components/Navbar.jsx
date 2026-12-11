import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Process', path: '/process' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-white'
        : 'text-[#A1A1AA] hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080817]/95 backdrop-blur-xl">
      <nav
        className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-white"
          aria-label="JUNAID DIGITAL Home"
        >
          JUNAID<span className="text-[#A78BFA]"> DIGITAL</span>
          <span className="ml-1 text-[#7C3AED]">.</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={navLinkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link
            to="/quote"
            className="rounded-lg bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="text-2xl leading-none">
            {menuOpen ? '×' : '☰'}
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#080817] px-6 py-5 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={navLinkClass}
                onClick={closeMenu}
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/quote"
              onClick={closeMenu}
              className="rounded-lg bg-[#7C3AED] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#6D28D9]"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
