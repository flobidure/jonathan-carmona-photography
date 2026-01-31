import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jonathan Carmona - Photographe de Mariage en Aveyron',
  description: '15 ans d\'expérience à capturer l\'authenticité de vos plus beaux jours. Photographe de mariage spécialisé en reportages émotionnels naturels en Aveyron (Rodez, Millau, Villefranche-de-Rouergue).',
  keywords: ['photographe mariage Aveyron', 'photographe mariage Rodez', 'photographe mariage Millau', 'photographe mariage Villefranche-de-Rouergue', 'photographe mariage château', 'reportage mariage Aveyron'],
  authors: [{ name: 'Jonathan Carmona' }],
  openGraph: {
    title: 'Jonathan Carmona - Photographe de Mariage en Aveyron',
    description: '15 ans d\'expérience à capturer l\'authenticité de vos plus beaux jours',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Jonathan Carmona Photographie',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jonathan Carmona - Photographe de Mariage en Aveyron',
    description: '15 ans d\'expérience à capturer l\'authenticité de vos plus beaux jours',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-neutral-50 text-neutral-900">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
