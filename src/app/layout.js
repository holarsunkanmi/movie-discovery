import '@fontsource-variable/inter'
import './globals.css'
import { themeScript } from '@/lib/themeScript'
import StoreProvider from '@/store/StoreProvider'
import Shell from '@/components/Shell'

export const metadata = {
  title: { default: 'Discover TV shows | Showscout', template: '%s | Showscout' },
  description: 'Showscout: an accessible, responsive app for discovering TV shows, with search, genres and a watchlist.',
  icons: { icon: '/favicon.svg' },
}

export const viewport = {
  themeColor: '#be123c',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript('showscout:theme') }} />
      </head>
      <body>
        <StoreProvider>
          <Shell>{children}</Shell>
        </StoreProvider>
      </body>
    </html>
  )
}
