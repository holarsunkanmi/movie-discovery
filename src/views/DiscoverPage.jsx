'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useUrlParams } from '@/lib/useUrlParams'
import { getShowsPage, searchShows } from '@/lib/api'
import { useAsync } from '@/lib/useAsync'
import { CardGridSkeleton, ErrorBox, ShowCard } from '@/components/ShowCard'

const GENRES = [
  'Drama',
  'Comedy',
  'Action',
  'Crime',
  'Science-Fiction',
  'Thriller',
  'Romance',
  'Horror',
  'Fantasy',
  'Mystery',
  'Adventure',
  'Family',
]
const SORTS = { rating: 'Highest rated', newest: 'Newest first', name: 'Name (A–Z)' }
const STEP = 24

async function loadCatalogue() {
  const pages = await Promise.all([getShowsPage(0), getShowsPage(1)])
  return pages.flat()
}

export function DiscoverPage() {
  const uid = useId()
  const [params, setParams] = useUrlParams()
  const urlQuery = params.get('q') ?? ''
  const genre = params.get('genre') ?? ''
  const sort = params.get('sort') in SORTS ? params.get('sort') : 'rating'
  const [input, setInput] = useState(urlQuery)
  const [visible, setVisible] = useState(STEP)
  const listRef = useRef(null)
  const focusIndex = useRef(null)

  // Debounce typing into the URL so results update ~350ms after the user stops typing.
  useEffect(() => {
    const t = setTimeout(() => {
      if (input.trim() === urlQuery) return
      const next = new URLSearchParams(params)
      if (input.trim()) next.set('q', input.trim())
      else next.delete('q')
      setParams(next)
      setVisible(STEP)
    }, 350)
    return () => clearTimeout(t)
  }, [input, urlQuery, params, setParams])

  const catalogue = useAsync('catalogue', loadCatalogue)
  const search = useAsync(`search:${urlQuery}`, () => (urlQuery ? searchShows(urlQuery) : Promise.resolve([])))
  const source = urlQuery ? search : catalogue

  const shows = useMemo(() => {
    const list = (source.data ?? []).filter((s) => !genre || s.genres.includes(genre))
    if (urlQuery && sort === 'rating' && !params.get('sort')) return list // keep search relevance by default
    const by = {
      rating: (a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0),
      newest: (a, b) => (b.premiered ?? '').localeCompare(a.premiered ?? ''),
      name: (a, b) => a.name.localeCompare(b.name),
    }
    return list.slice().sort(by[sort])
  }, [source.data, genre, sort, urlQuery, params])

  useEffect(() => {
    if (focusIndex.current === null) return
    listRef.current?.querySelectorAll('li')[focusIndex.current]?.querySelector('a')?.focus()
    focusIndex.current = null
  }, [visible])

  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
    setVisible(STEP)
  }

  const heading = urlQuery ? `Results for “${urlQuery}”` : genre ? `${genre} shows` : 'Popular shows'

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Find your next favourite show</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Search thousands of TV shows, filter by genre and build your watchlist.</p>
      </div>

      <form role="search" aria-label="Shows" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={`${uid}-q`} className="sr-only">
            Search shows
          </label>
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            id={`${uid}-q`}
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search by title, e.g. The Office"
            className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-3 text-base text-slate-900 shadow-sm placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-400"
          />
        </div>
        <div className="sm:w-52">
          <label htmlFor={`${uid}-sort`} className="sr-only">
            Sort by
          </label>
          <select
            id={`${uid}-sort`}
            value={urlQuery && !params.get('sort') ? 'relevance' : sort}
            onChange={(e) => setParam('sort', e.target.value === 'relevance' ? '' : e.target.value)}
            className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {urlQuery && <option value="relevance">Sort: Best match</option>}
            {Object.entries(SORTS).map(([k, l]) => (
              <option key={k} value={k}>
                Sort: {l}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div role="group" aria-label="Filter by genre" className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {['', ...GENRES].map((g) => (
          <button
            key={g || 'all'}
            type="button"
            aria-pressed={genre === g}
            onClick={() => setParam('genre', g)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${
              genre === g
                ? 'border-rose-700 bg-rose-700 text-white'
                : 'border-slate-300 text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500'
            }`}
          >
            {g || 'All genres'}
          </button>
        ))}
      </div>

      <section aria-labelledby={`${uid}-results`} className="mt-6">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2 id={`${uid}-results`} className="text-xl font-bold">
            {heading}
          </h2>
          <p role="status" className="text-sm text-slate-600 dark:text-slate-400">
            {source.loading ? '' : source.data ? `${shows.length} ${shows.length === 1 ? 'show' : 'shows'}` : ''}
          </p>
        </div>

        {source.loading && <CardGridSkeleton />}
        {source.error && <ErrorBox message={source.error} onRetry={source.retry} />}
        {source.data && shows.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
            <p className="font-semibold">No shows found.</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Try another title or a different genre.</p>
          </div>
        )}
        {source.data && shows.length > 0 && (
          <>
            <ul ref={listRef} className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {shows.slice(0, visible).map((s) => (
                <li key={s.id}>
                  <ShowCard show={s} />
                </li>
              ))}
            </ul>
            {visible < shows.length && (
              <div className="mt-10 flex flex-col items-center gap-2">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Showing {visible} of {shows.length}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    focusIndex.current = visible
                    setVisible((v) => v + STEP)
                  }}
                  className="rounded-lg bg-rose-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-800"
                >
                  Show more
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
