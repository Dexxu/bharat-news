import type { Metadata, Viewport } from 'next'
import { Inter, Poppins, Noto_Sans_Devanagari, Noto_Sans_Bengali, Noto_Sans_Telugu, Noto_Sans_Tamil, Noto_Sans_Gujarati, Noto_Sans_Kannada, Noto_Sans_Malayalam, Noto_Sans_Gurmukhi, Noto_Sans_Oriya, Noto_Nastaliq_Urdu } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const hindi = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-hindi',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  variable: '--font-bengali',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const telugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  variable: '--font-telugu',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const tamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  variable: '--font-tamil',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const gujarati = Noto_Sans_Gujarati({
  subsets: ['gujarati'],
  variable: '--font-gujarati',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const kannada = Noto_Sans_Kannada({
  subsets: ['kannada'],
  variable: '--font-kannada',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const malayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam'],
  variable: '--font-malayalam',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const punjabi = Noto_Sans_Gurmukhi({
  subsets: ['gurmukhi'],
  variable: '--font-punjabi',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const odia = Noto_Sans_Oriya({
  subsets: ['oriya'],
  variable: '--font-odia',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const urdu = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  variable: '--font-urdu',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Bharat News - India\'s Multilingual News Platform',
    template: '%s | Bharat News',
  },
  description: 'Read latest news in 22 Indian languages including Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati, Urdu, Kannada, Odia, Malayalam, Punjabi, and more. Breaking news, politics, business, sports, entertainment.',
  keywords: ['news', 'india', 'hindi', 'bengali', 'telugu', 'marathi', 'tamil', 'gujarati', 'urdu', 'kannada', 'odia', 'malayalam', 'punjabi', 'assamese', 'breaking news', 'latest news'],
  authors: [{ name: 'Bharat News' }],
  creator: 'Bharat News',
  publisher: 'Bharat News',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://bharatnews.in',
    siteName: 'Bharat News',
    title: 'Bharat News - India\'s Multilingual News Platform',
    description: 'Read latest news in 22 Indian languages',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bharat News',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bharat News',
    description: 'India\'s Multilingual News Platform - 22 Languages',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
  alternates: {
    canonical: 'https://bharatnews.in',
    languages: {
      'en': 'https://bharatnews.in',
      'hi': 'https://bharatnews.in/hi',
      'bn': 'https://bharatnews.in/bn',
      'te': 'https://bharatnews.in/te',
      'mr': 'https://bharatnews.in/mr',
      'ta': 'https://bharatnews.in/ta',
      'gu': 'https://bharatnews.in/gu',
      'ur': 'https://bharatnews.in/ur',
      'kn': 'https://bharatnews.in/kn',
      'or': 'https://bharatnews.in/or',
      'ml': 'https://bharatnews.in/ml',
      'pa': 'https://bharatnews.in/pa',
      'as': 'https://bharatnews.in/as',
      'mai': 'https://bharatnews.in/mai',
      'sat': 'https://bharatnews.in/sat',
      'ks': 'https://bharatnews.in/ks',
      'ne': 'https://bharatnews.in/ne',
      'sd': 'https://bharatnews.in/sd',
      'doi': 'https://bharatnews.in/doi',
      'man': 'https://bharatnews.in/man',
      'bod': 'https://bharatnews.in/bod',
      'kok': 'https://bharatnews.in/kok',
      'sa': 'https://bharatnews.in/sa',
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const fontVariables = [
    inter.variable,
    poppins.variable,
    hindi.variable,
    bengali.variable,
    telugu.variable,
    tamil.variable,
    gujarati.variable,
    kannada.variable,
    malayalam.variable,
    punjabi.variable,
    odia.variable,
    urdu.variable,
  ].join(' ')

  return (
    <html lang="en" class={fontVariables} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://static.toiimg.com" />
        <link rel="dns-prefetch" href="https://assets.thehindu.com" />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--card)',
                color: 'var(--card-foreground)',
                border: '1px solid var(--border)',
                borderRadius: '0.5rem',
                padding: '1rem',
              },
              success: {
                iconTheme: {
                  primary: 'var(--primary)',
                  secondary: 'var(--primary-foreground)',
                },
              },
              error: {
                iconTheme: {
                  primary: 'var(--destructive)',
                  secondary: 'var(--destructive-foreground)',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}