'use client'

import Link from 'next/link'
import { useWatchlist } from '@/lib/watchlist'
import { ShowCard } from '@/components/ShowCard'

export function WatchlistPage() {
  const { list } = useWatchlist()
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight focus:outline-none">Your watchlist</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">
        {list.length === 0
          ? 'Shows you save will appear here.'
          : `${list.length} ${list.length === 1 ? 'show' : 'shows'} saved in this browser.`}
      </p>
      {list.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
          <p className="font-semibold">Your watchlist is empty</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Use the bookmark button on any show to save it for later.</p>
          <Link href="/" className="mt-6 inline-block rounded-lg bg-rose-700 px-5 py-2.5 font-semibold text-white hover:bg-rose-800">
            Discover shows
          </Link>
        </div>
      ) : (
        <>
          <h2 className="sr-only">Saved shows</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {list.map((s) => (
              <li key={s.id}>
                <ShowCard show={s} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
