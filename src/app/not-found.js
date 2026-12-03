import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold focus:outline-none">Page not found</h1>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-rose-700 px-5 py-2.5 font-semibold text-white">
        Back to discover
      </Link>
    </div>
  )
}
