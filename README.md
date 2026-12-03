# Showscout: TV Show Discovery

A responsive and accessible app for discovering TV shows, built with Next.js, React and JavaScript. Data comes from the free [TVMaze API](https://www.tvmaze.com/api), so no API key is needed.

**Live demo:** _add your Vercel URL here_

## Features

- **Browse popular shows** sorted by rating, release date or name
- **Search as you type**, with a debounced request roughly 350 ms after you stop typing
- **Genre filter chips**
- **The URL holds the search, genre and sort** (for example `/?q=office&genre=Comedy`), so any view can be shared
- **Show pages** with the poster, a blurred backdrop, rating, summary, details, seasons, cast and a link to the official site
- **Watchlist** you can add to from any card or show page, stored in `localStorage`
- **"Show more" pagination**: focus moves to the first new result. This is deliberate. Infinite scroll can make the footer impossible to reach and disorients keyboard and screen-reader users
- Loading skeletons, empty states, an error state with a retry button and a 404 page
- **Dark mode**

## Accessibility

- **Route changes move focus to the page `<h1>`** and update `document.title`.
- The watchlist buttons are toggle buttons (`aria-pressed`) with the show's name in their label. Adding or removing a show is announced through a live region.
- Genre chips are toggle buttons in a labelled group. The result count is announced as a status.
- Each card is a single link to its show, with the watchlist toggle as a separate control. Ratings include screen-reader text ("Rating 8.2 out of 10").
- Show summaries arrive from the API as HTML. They are converted to plain text with `DOMParser`, so no HTML from the API is injected into the page.
- Links that open in a new tab say so to screen readers.
- Includes a skip link, a visible focus outline and `prefers-reduced-motion` support.
- The app has **0 axe-core violations** on every page, at mobile and desktop sizes, in light and dark themes.

## Tech stack

Next.js 16 (App Router) · React 19 · JavaScript · Redux Toolkit · Tailwind CSS v4 · TVMaze API

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To deploy, import the repo into Vercel and click **Deploy**. No configuration is needed.

## State management

The watchlist is a **Redux Toolkit** slice (`src/store/watchlistSlice.js`). It is shared by the header count, every show card, the show page and the watchlist page. `StoreProvider` loads it from `localStorage` after the page loads in the browser and saves it on every change. Components use a small `useWatchlist()` hook (`src/lib/watchlist.js`).

## Project structure

```
src/
  app/                     App Router routes
    layout.js              Root layout: metadata, theme script, Redux provider, site shell
    page.js                Discover (/)
    show/[id]/page.js      Show details
    watchlist/page.js      Saved shows
    not-found.js
  views/                   DiscoverPage, ShowPage, WatchlistPage
  components/              Shell (header, nav, focus management), ShowCard (card, poster, skeleton, error)
  store/                   watchlistSlice.js, StoreProvider.jsx
  lib/                     api.js (TVMaze), watchlist.js, useUrlParams.js, useAsync.js
```

Posters and cast photos use `next/image` with TVMaze's CDN allowed in `next.config.mjs`.
