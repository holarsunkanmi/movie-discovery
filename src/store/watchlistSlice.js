import { createSlice } from '@reduxjs/toolkit'

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: { list: [], hydrated: false, announcement: '' },
  reducers: {
    watchlistHydrated(state, { payload }) {
      state.list = payload
      state.hydrated = true
    },
    /** Adds the show if it isn't saved yet, otherwise removes it. */
    showToggled(state, { payload: show }) {
      const exists = state.list.some((s) => s.id === show.id)
      const msg = exists ? `${show.name} removed from your watchlist.` : `${show.name} added to your watchlist.`
      // Screen readers ignore a live region whose text doesn't change, so vary repeats invisibly.
      state.announcement = state.announcement === msg ? `${msg} ` : msg
      if (exists) {
        state.list = state.list.filter((s) => s.id !== show.id)
      } else {
        const { id, name, genres, premiered, ended, status, rating, image } = show
        state.list.unshift({ id, name, genres, premiered, ended, status, rating, image })
      }
    },
  },
})

export const { watchlistHydrated, showToggled } = watchlistSlice.actions
export default watchlistSlice.reducer

export const selectWatchlist = (s) => s.watchlist.list
export const selectAnnouncement = (s) => s.watchlist.announcement
