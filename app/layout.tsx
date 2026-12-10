
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: {
    default: 'LOOTS — Laboratory for Optics and Optical Thin Films | Ruđer Bošković Institute',
    template: '%s | LOOTS, Ruđer Bošković Institute',
  },
  description:
    'The Laboratory for Optics and Optical Thin Films (LOOTS) at the Ruđer Bošković Institute conducts experimental, theoretical and computational research in optical materials, thin-film coatings, plasmonics and nano-optics.',
  generator: 'v0.app',
  keywords: [
    'optical thin films',
    'optical coatings',
    'plasmonics',
    'computational nano-optics',
    'density functional theory',
    'spectroscopic ellipsometry',
    'Ruđer Bošković Institute',
    'Zagreb',
  ],
  icons: {
  icon: [
    { url: '/loots-website/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
    { url: '/loots-website/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    { url: '/loots-website/icon.svg', type: 'image/svg+xml' },
  ],
  apple: '/loots-website/apple-icon.png',
},
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#08111f' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${jetbrains.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider forcedTheme="light">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
