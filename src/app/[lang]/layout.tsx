import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { INDIAN_LANGUAGES, getLanguage, isRTL, LanguageCode } from '@/lib/languages'

interface LangLayoutProps {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: LangLayoutProps): Promise<Metadata> {
  const { lang } = await params
  const language = getLanguage(lang.toUpperCase())

  return {
    title: language.nativeName,
    description: `Read latest news in ${language.name} (${language.nativeName}). Breaking news, politics, business, sports, entertainment and more.`,
    alternates: {
      canonical: `/${lang.toLowerCase()}`,
      languages: Object.fromEntries(
        INDIAN_LANGUAGES.map(l => [l.code.toLowerCase(), `/${l.code.toLowerCase()}`])
      ),
    },
  }
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params
  const languageCode = lang.toUpperCase() as LanguageCode
  const language = getLanguage(languageCode)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode)) {
    notFound()
  }

  const rtl = isRTL(languageCode)

  return (
    <html lang={lang.toLowerCase()} dir={rtl ? 'rtl' : 'ltr'}>
      <body className={rtl ? 'rtl' : ''}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1 pt-20 pb-12" id="main-content">
            <div className="container mx-auto px-4">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}