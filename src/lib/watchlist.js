'use client'

import { useDispatch, useSelector } from 'react-redux'
import { selectAnnouncement, selectWatchlist, showToggled } from '@/store/watchlistSlice'

/** Convenience hook over the Redux watchlist slice. */
export function useWatchlist() {
  const dispatch = useDispatch()
  const list = useSelector(selectWatchlist)
  return {
    list,
    announcement: useSelector(selectAnnouncement),
    has: (id) => list.some((s) => s.id === id),
    toggle: (show) => dispatch(showToggled(show)),
  }
}
