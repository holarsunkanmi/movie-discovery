const BASE = 'https://api.tvmaze.com'

async function get(path, signal) {
  const res = await fetch(`${BASE}${path}`, { signal })
  if (res.status === 404) throw Object.assign(new Error('Not found'), { status: 404 })
  if (!res.ok) throw new Error('Could not reach the TV database.')
  return res.json()
}

/** TVMaze serves its catalogue in pages of up to 250 shows. */
export function getShowsPage(page) {
  return get(`/shows?page=${page}`)
}

export async function searchShows(q) {
  const r = await get(`/search/shows?q=${encodeURIComponent(q)}`)
  return r.map((x) => x.show)
}

export function getShow(id) {
  return get(`/shows/${id}?embed[]=cast&embed[]=seasons`)
}

/** Show summaries arrive as HTML. Convert to plain text rather than injecting markup. */
export function plainText(html) {
  if (!html) return ''
  const doc = new DOMParser().parseFromString(html, 'text/html')
  return (doc.body.textContent ?? '').trim()
}

export function years(s) {
  const start = s.premiered?.slice(0, 4)
  if (!start) return ''
  if (s.status === 'Running') return `${start}–present`
  const end = s.ended?.slice(0, 4)
  return end && end !== start ? `${start}–${end}` : start
}
