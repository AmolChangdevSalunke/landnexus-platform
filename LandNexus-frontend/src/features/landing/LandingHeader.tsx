import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe2, Menu, X } from 'lucide-react'
import logoUrl from '../../assets/landnexus-logo.png'
import { APP_TAGLINE } from '../../utils/strings'

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Platform', href: '#platform' },
  { label: 'Impact', href: '#impact' },
  { label: 'For everyone', href: '#for-everyone' },
]

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-forest-100/70 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80">
      <div className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="flex min-w-0 shrink-0 items-center gap-2.5 text-navy-900"
          aria-label="LandNexus home"
        >
          <img
            src={logoUrl}
            alt=""
            className="h-10 w-10 shrink-0 object-contain"
            decoding="async"
          />
          <span className="min-w-0">
            <span className="block text-base font-extrabold tracking-tight text-forest-900">
              LandNexus
            </span>
            <span className="hidden max-w-[220px] truncate text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:block">
              {APP_TAGLINE}
            </span>
          </span>
        </Link>

        <nav aria-label="Landing navigation" className="ml-6 hidden flex-1 lg:block">
          <ul className="flex items-center justify-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-forest-50 hover:text-forest-800"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
            aria-label="Language: English"
          >
            <Globe2 aria-hidden="true" className="h-3.5 w-3.5 text-forest-600" />
            English
          </span>
          <Link
            to="/login"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-white hover:text-forest-800"
          >
            Sign in
          </Link>
          <Link
            to="/login"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest-700 px-4 text-sm font-bold text-white shadow-sm shadow-forest-900/10 transition-colors hover:bg-forest-800"
          >
            Get started
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-controls="landing-mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="landing-mobile-menu"
          className="border-t border-forest-100 bg-cream px-5 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile landing navigation">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-forest-100 pt-4">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700"
            >
              Sign in
            </Link>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-forest-700 text-sm font-bold text-white"
            >
              Get started
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}
