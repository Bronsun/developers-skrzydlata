import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import ClientLayout from './ClientLayout';
import logoFavicon from '../assets/logo-budhaus-white-bg.png';


const inter = Inter({ subsets: ['latin'] })


export const metadata: Metadata = {
  title: 'BUD Haus - Energooszczędne Domy Siedlisko | Łódź, Zgierz',
  description: 'Kameralne osiedle 6 energooszczędnych domów w Siedlisku przy ul. Akacjowej. Fotowoltaika, pompa ciepła, klimatyzacja. 15 min do Łodzi, 5 min do Zgierza.',
  keywords: 'domy energooszczędne, Siedlisko, Łódź, Zgierz, fotowoltaika, pompa ciepła, klimatyzacja, BUD Haus, domy jednorodzinne, osiedle, ul. Akacjowa',
  authors: [{ name: 'BUD HAUS sp. z o.o.' }],
  creator: 'BUD HAUS sp. z o.o.',
  publisher: 'BUD HAUS sp. z o.o.',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://budhaus.pl',
    siteName: 'BUD Haus',
    title: 'BUD Haus - Energooszczędne Domy Siedlisko | Łódź, Zgierz',
    description: 'Kameralne osiedle 6 energooszczędnych domów w Siedlisku przy ul. Akacjowej. Fotowoltaika, pompa ciepła, klimatyzacja. 15 min do Łodzi, 5 min do Zgierza.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BUD Haus - Osiedle Słoneczne Siedlisko',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BUD Haus - Energooszczędne Domy Siedlisko',
    description: 'Kameralne osiedle 6 energooszczędnych domów w Siedlisku przy ul. Akacjowej. Fotowoltaika, pompa ciepła, klimatyzacja.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://budhaus.pl',
  },
  icons: {
    icon: logoFavicon.src,
    apple: logoFavicon.src,
  },
}



export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
