import type { Metadata } from 'next'
import { Outfit, Playfair_Display } from 'next/font/google'
import './globals.css'
import { I18nProvider } from '@/lib/i18n'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Peittava Oy — Ammattimainen maalaus Uudellamaalla',
  description:
    'Ammattimainen ulko- ja sisämaalaus Uudellamaalla. Pyydä ilmainen tarjouskäynti.',
  openGraph: {
    title: 'Peittava Oy',
    description: 'Ammattimainen ulko- ja sisämaalaus Uudellamaalla.',
    url: 'https://www.peittava.fi',
    siteName: 'Peittava Oy',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fi">
      <body className={`${outfit.variable} ${playfair.variable} font-sans`}>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  )
}
