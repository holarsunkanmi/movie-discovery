'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useWatchlist } from '@/lib/watchlist'
import { useTheme } from '@/lib/useTheme'
import { BookmarkIcon } from '@/components/ShowCard'

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
  </svg>
)
const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
)

/** Moves focus to the new page's <h1> after client-side navigation so screen-reader users know the page changed. */
function useRouteFocus() {
  const pathname = usePathname()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    // Wait a frame so the new page (and possibly its loaded heading) has rendered.
    const t = setTimeout(() => {
      const h1 = document.querySelector('main h1')
      if (h1) {
        h1.setAttribute('tabindex', '-1')
        h1.focus({ preventScroll: true })
      }
    }, 50)
    return () => clearTimeout(t)
  }, [pathname])
}

export default function Shell({ children }) {
  const { list, announcement } = useWatchlist()
  const count = list.length
  const { theme, toggle } = useTheme('showscout:theme')
  useRouteFocus()

  const navClass = ({ isActive }) =>
    `hidden rounded-lg px-3 py-2 text-sm font-semibold sm:inline-block ${isActive ? 'text-rose-800 dark:text-rose-300' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'}`

  return (
    <div className="flex min-h-dvh flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-rose-700 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="" width={32} height={32} />
            <span className="whitespace-nowrap text-lg font-bold tracking-tight">Showscout</span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1">
            <NavLink href="/" className={navClass}>
              Discover
            </NavLink>
            <button
              type="button"
              onClick={toggle}
              aria-pressed={theme === 'dark'}
              aria-label="Dark mode"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <NavLink href="/watchlist"
              className={({ isActive }) =>
                `relative inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold ${isActive ? 'bg-rose-50 text-rose-900 dark:bg-rose-950 dark:text-rose-100' : 'text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800'}`
              }
            >
              <BookmarkIcon filled={false} />
              <span>Watchlist</span>
              <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-rose-700 px-1.5 text-xs font-bold text-white">
                {count}
              </span>
              <span className="sr-only">{count === 1 ? 'show' : 'shows'}</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 focus:outline-none sm:px-6 sm:py-8">
        {children}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-slate-600 sm:px-6 dark:text-slate-400">
          TV data from{' '}
          <a href="https://www.tvmaze.com/api" className="font-medium text-rose-700 underline underline-offset-2 dark:text-rose-300">
            TVMaze
          </a>
          , licensed under CC BY-SA.
        </div>
      </footer>

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </div>
  )
}

/** Link that knows whether it points at the current page (like React Router's NavLink). */
function NavLink({ href, className, children }) {
  const pathname = usePathname()
  const isActive = pathname === href
  return (
    <Link href={href} aria-current={isActive ? 'page' : undefined} className={typeof className === 'function' ? className({ isActive }) : className}>
      {children}
    </Link>
  )
}
