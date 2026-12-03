'use client'

import Image from 'next/image'
import { useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getShow, plainText, years } from '@/lib/api'
import { useAsync } from '@/lib/useAsync'
import { useWatchlist } from '@/lib/watchlist'
import { BookmarkIcon, ErrorBox, Poster } from '@/components/ShowCard'

export function ShowPage() {
  const id = Number(useParams().id)
  const { data: show, loading, error, retry } = useAsync(`show:${id}`, () => getShow(id))
  const { has, toggle } = useWatchlist()

  const title = loading ? 'Loading show' : show ? show.name : 'Show not found'
  useEffect(() => {
    document.title = `${title} | Showscout`
  }, [title])

  if (loading) {
    return (
      <>
        <p role="status" className="sr-only">
          Loading show…
        </p>
        <div className="flex animate-pulse flex-col gap-6 sm:flex-row" aria-hidden="true">
          <div className="aspect-[2/3] w-48 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="flex-1 space-y-4">
            <div className="h-9 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-28 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      </>
    )
  }
  if (error === 'Not found' || (!error && !show)) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Show not found</h1>
        <Link href="/" className="mt-6 inline-block rounded-lg bg-rose-700 px-5 py-2.5 font-semibold text-white hover:bg-rose-800">
          Back to discover
        </Link>
      </div>
    )
  }
  if (error || !show) return <ErrorBox message={error ?? ''} onRetry={retry} />

  const saved = has(show.id)
  const cast = show._embedded?.cast ?? []
  const seasons = show._embedded?.seasons ?? []
  const runtime = show.runtime ?? show.averageRuntime
  const facts = [
    ['Network', show.network?.name ?? show.webChannel?.name ?? ''],
    ['Status', show.status],
    ['Runtime', runtime ? `${runtime} min` : ''],
    ['Language', show.language ?? ''],
    [
      'Premiered',
      show.premiered ? new Date(show.premiered).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    ],
  ].filter(([, v]) => v)

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6 text-sm">
        <Link href="/" className="inline-flex items-center gap-1 font-semibold text-rose-700 hover:underline dark:text-rose-300">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to discover
        </Link>
      </nav>

      <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white">
        {show.image && (
          <Image
            src={show.image.original}
            alt=""
            fill
            sizes="100vw"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
            aria-hidden="true"
          />
        )}
        <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:p-10">
          <div className="aspect-[2/3] w-40 shrink-0 overflow-hidden rounded-2xl shadow-2xl sm:w-56">
            <Poster show={show} />
          </div>
          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight focus:outline-none sm:text-4xl">{show.name}</h1>
            <p className="mt-2 text-slate-200">{[years(show), show.genres.join(', ')].filter(Boolean).join(' · ')}</p>
            {show.rating.average !== null && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 font-semibold">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#fbbf24" aria-hidden="true">
                  <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9Z" />
                </svg>
                {show.rating.average.toFixed(1)}
                <span className="font-normal text-slate-200"> / 10</span>
              </p>
            )}
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-100">{plainText(show.summary) || 'No summary available.'}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => toggle(show)}
                aria-pressed={saved}
                className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 font-semibold ${saved ? 'bg-white text-slate-900' : 'bg-rose-700 text-white hover:bg-rose-600'}`}
              >
                <BookmarkIcon filled={saved} />
                {saved ? 'In your watchlist' : 'Add to watchlist'}
              </button>
              {show.officialSite && (
                <a
                  href={show.officialSite}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/40 px-5 font-semibold hover:bg-white/10"
                >
                  Official site
                  <span className="sr-only">(opens in a new tab)</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[18rem_1fr]">
        <div className="space-y-8">
          <section aria-labelledby="facts-h">
            <h2 id="facts-h" className="mb-3 text-lg font-bold">
              Details
            </h2>
            <dl className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2">
                  <dt className="text-slate-600 dark:text-slate-400">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          {seasons.length > 0 && (
            <section aria-labelledby="seasons-h">
              <h2 id="seasons-h" className="mb-3 text-lg font-bold">
                Seasons
              </h2>
              <ul className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
                {seasons.map((s) => (
                  <li key={s.id} className="flex justify-between gap-4 py-2">
                    <span className="font-medium">Season {s.number}</span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {[s.episodeOrder ? `${s.episodeOrder} episodes` : '', s.premiereDate?.slice(0, 4) ?? ''].filter(Boolean).join(' · ')}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <section aria-labelledby="cast-h">
          <h2 id="cast-h" className="mb-4 text-lg font-bold">
            Cast
          </h2>
          {cast.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-400">No cast information available.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {cast.slice(0, 16).map((c) => (
                <li key={`${c.person.id}-${c.character.name}`} className="flex items-center gap-3">
                  {c.person.image ? (
                    <Image src={c.person.image.medium} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-200 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      aria-hidden="true"
                    >
                      {c.person.name
                        .split(' ')
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                  )}
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold">{c.person.name}</p>
                    <p className="text-slate-600 dark:text-slate-400">as {c.character.name}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
