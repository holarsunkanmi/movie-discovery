'use client'

import { useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import watchlistReducer, { watchlistHydrated } from './watchlistSlice'

const KEY = 'showscout:watchlist'

export default function StoreProvider({ children }) {
  const [store] = useState(() => configureStore({ reducer: { watchlist: watchlistReducer } }))

  useEffect(() => {
    // localStorage only exists in the browser: load the saved watchlist after mount, then save on every change.
    let saved = []
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) ?? '[]')
      if (Array.isArray(parsed)) saved = parsed
    } catch {
      /* ignore corrupt data */
    }
    store.dispatch(watchlistHydrated(saved))
    let last = store.getState().watchlist.list
    return store.subscribe(() => {
      const list = store.getState().watchlist.list
      if (list !== last) {
        last = list
        try {
          localStorage.setItem(KEY, JSON.stringify(list))
        } catch {
          /* storage unavailable */
        }
      }
    })
  }, [store])

  return <Provider store={store}>{children}</Provider>
}
