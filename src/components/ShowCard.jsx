'use client'

import Image from 'next/image'
import Link from 'next/link'
import { years } from '@/lib/api'
import { useWatchlist } from '@/lib/watchlist'

export function Poster({ show, className = '' }) {
  return show.image ? (
    <Image src={show.image.medium} alt="" width={210} height={295} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className={`h-full w-full object-cover ${className}`} />
  ) : (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900 p-3 text-center text-sm font-semibold text-white ${className}`}
      aria-hidden="true"
    >
      {show.name}
    </div>
  )
}

export function BookmarkIcon({ filled }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3h12v18l-6-4-6 4Z" />
    </svg>
  )
}

export function ShowCard({ show }) {
  const { has, toggle } = useWatchlist()
  const saved = has(show.id)
  const rating = show.rating.average

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-200 shadow-sm dark:bg-slate-800">
        <Poster show={show} className="transition-transform duration-300 group-hover:scale-105" />
        {rating !== null && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-slate-950/85 px-1.5 py-0.5 text-xs font-bold text-white">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="#fbbf24" aria-hidden="true">
              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9Z" />
            </svg>
            <span className="sr-only">Rating </span>
            {rating.toFixed(1)}
            <span className="sr-only"> out of 10</span>
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={() => toggle(show)}
        aria-pressed={saved}
        aria-label={`Watchlist: ${show.name}`}
        className={`absolute right-2 top-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full shadow ${saved ? 'bg-rose-700 text-white' : 'bg-white/95 text-slate-800 hover:bg-white'}`}
      >
        <BookmarkIcon filled={saved} />
      </button>
      <h3 className="mt-2 text-sm font-semibold leading-snug text-slate-900 dark:text-white">
        <Link href={`/show/${show.id}`} className="after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:underline">
          {show.name}
        </Link>
      </h3>
      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
        {[years(show), show.genres.slice(0, 2).join(', ')].filter(Boolean).join(' · ')}
      </p>
    </article>
  )
}

export function CardGridSkeleton({ count = 12 }) {
  return (
    <>
      <p role="status" className="sr-only">
        Loading shows…
      </p>
      <div className="grid animate-pulse grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <div key={i}>
            <div className="aspect-[2/3] rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="mt-2 h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    </>
  )
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-100"
    >
      <h2 className="text-lg font-bold">Something went wrong</h2>
      <p className="mt-1">{message} Please check your connection and try again.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
      >
        Try again
      </button>
    </div>
  )
}
