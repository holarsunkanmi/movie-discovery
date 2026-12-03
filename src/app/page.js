import { Suspense } from 'react'
import { DiscoverPage } from '@/views/DiscoverPage'
import { CardGridSkeleton } from '@/components/ShowCard'

export default function Page() {
  // DiscoverPage reads search, genre and sort from the URL query string, which needs a Suspense boundary.
  return (
    <Suspense fallback={<CardGridSkeleton />}>
      <DiscoverPage />
    </Suspense>
  )
}
