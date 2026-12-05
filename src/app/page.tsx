import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { INDIAN_LANGUAGES } from '@/lib/languages'

export const metadata: Metadata = {
  title: 'Bharat News - India\'s Multilingual News Platform',
  description: 'Read latest news in 22 Indian languages including Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati, Urdu, Kannada, Odia, Malayalam, Punjabi, and more.',
}

export default function HomePage() {
  // This will be handled by middleware for language detection
  // But we provide a fallback
  redirect('/en')
}