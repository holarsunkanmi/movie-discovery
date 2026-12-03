import { useEffect, useState } from 'react'

/** Minimal data-loading hook: re-runs when `key` changes, exposes loading/error/ready. */
export function useAsync(key, fn) {
  const [state, setState] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const fullKey = `${key}#${attempt}`

  useEffect(() => {
    let alive = true
    fn()
      .then((data) => alive && setState({ key: fullKey, status: 'ready', data }))
      .catch((e) => alive && setState({ key: fullKey, status: 'error', error: e.message || 'Something went wrong.' }))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullKey])

  const current = state && state.key === fullKey ? state : null
  return {
    loading: !current,
    error: current?.status === 'error' ? current.error : null,
    data: current?.status === 'ready' ? current.data : undefined,
    retry: () => setAttempt((a) => a + 1),
  }
}
