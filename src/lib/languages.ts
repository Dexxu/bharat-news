export const INDIAN_LANGUAGES = [
  { code: 'HI', name: 'Hindi', nativeName: 'हिन्दी', script: 'Devanagari', speakers: '600M+', regions: ['North India', 'Central India'], rtl: false },
  { code: 'BN', name: 'Bengali', nativeName: 'বাংলা', script: 'Bengali', speakers: '270M+', regions: ['West Bengal', 'Tripura', 'Assam'], rtl: false },
  { code: 'TE', name: 'Telugu', nativeName: 'తెలుగు', script: 'Telugu', speakers: '95M+', regions: ['Andhra Pradesh', 'Telangana'], rtl: false },
  { code: 'MR', name: 'Marathi', nativeName: 'मराठी', script: 'Devanagari', speakers: '99M+', regions: ['Maharashtra', 'Goa'], rtl: false },
  { code: 'TA', name: 'Tamil', nativeName: 'தமிழ்', script: 'Tamil', speakers: '75M+', regions: ['Tamil Nadu', 'Puducherry'], rtl: false },
  { code: 'GU', name: 'Gujarati', nativeName: 'ગુજરાતી', script: 'Gujarati', speakers: '55M+', regions: ['Gujarat', 'Dadra & Nagar Haveli'], rtl: false },
  { code: 'UR', name: 'Urdu', nativeName: 'اردو', script: 'Nastaliq', speakers: '70M+', regions: ['J&K', 'Telangana', 'UP', 'Bihar'], rtl: true },
  { code: 'KN', name: 'Kannada', nativeName: 'ಕನ್ನಡ', script: 'Kannada', speakers: '60M+', regions: ['Karnataka'], rtl: false },
  { code: 'OR', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', script: 'Odia', speakers: '37M+', regions: ['Odisha'], rtl: false },
  { code: 'ML', name: 'Malayalam', nativeName: 'മലയാളം', script: 'Malayalam', speakers: '38M+', regions: ['Kerala', 'Lakshadweep'], rtl: false },
  { code: 'PA', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', speakers: '33M+', regions: ['Punjab', 'Chandigarh', 'Delhi'], rtl: false },
  { code: 'AS', name: 'Assamese', nativeName: 'অসমীয়া', script: 'Assamese', speakers: '15M+', regions: ['Assam', 'Arunachal Pradesh'], rtl: false },
  { code: 'MAI', name: 'Maithili', nativeName: 'मैथिली', script: 'Devanagari', speakers: '13M+', regions: ['Bihar', 'Jharkhand'], rtl: false },
  { code: 'SAT', name: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', script: 'Ol Chiki', speakers: '7M+', regions: ['Jharkhand', 'West Bengal', 'Odisha'], rtl: false },
  { code: 'KS', name: 'Kashmiri', nativeName: 'کٲشُر', script: 'Perso-Arabic', speakers: '7M+', regions: ['Jammu & Kashmir'], rtl: true },
  { code: 'NE', name: 'Nepali', nativeName: 'नेपाली', script: 'Devanagari', speakers: '3M+', regions: ['Sikkim', 'Darjeeling'], rtl: false },
  { code: 'SD', name: 'Sindhi', nativeName: 'سندھی', script: 'Perso-Arabic', speakers: '2.7M+', regions: ['Gujarat', 'Rajasthan', 'Maharashtra'], rtl: true },
  { code: 'DOI', name: 'Dogri', nativeName: 'डोगरी', script: 'Devanagari', speakers: '2.6M+', regions: ['Jammu & Kashmir'], rtl: false },
  { code: 'MAN', name: 'Manipuri', nativeName: 'মেইতেই লোন', script: 'Meitei Mayek', speakers: '1.8M+', regions: ['Manipur'], rtl: false },
  { code: 'BOD', name: 'Bodo', nativeName: 'बड़ो', script: 'Devanagari', speakers: '1.4M+', regions: ['Assam'], rtl: false },
  { code: 'KOK', name: 'Konkani', nativeName: 'कोंकणी', script: 'Devanagari', speakers: '2.2M+', regions: ['Goa', 'Karnataka', 'Maharashtra', 'Kerala'], rtl: false },
  { code: 'SA', name: 'Sanskrit', nativeName: 'संस्कृतम्', script: 'Devanagari', speakers: '25K+', regions: ['Pan-India (liturgical)'], rtl: false },
  { code: 'EN', name: 'English', nativeName: 'English', script: 'Latin', speakers: '130M+', regions: ['Pan-India'], rtl: false },
] as const

export type LanguageCode = typeof INDIAN_LANGUAGES[number]['code']

export const LANGUAGE_MAP = Object.fromEntries(
  INDIAN_LANGUAGES.map(lang => [lang.code, lang])
)

export const RTL_LANGUAGES = INDIAN_LANGUAGES.filter(l => l.rtl).map(l => l.code)

export const MAJOR_LANGUAGES = ['HI', 'BN', 'TE', 'MR', 'TA', 'GU', 'UR', 'KN', 'OR', 'ML', 'PA', 'AS', 'EN']

export function getLanguage(code: string) {
  return LANGUAGE_MAP[code as LanguageCode] || LANGUAGE_MAP.EN
}

export function getLanguageName(code: string, inNative = false) {
  const lang = getLanguage(code)
  return inNative ? lang.nativeName : lang.name
}

export function isRTL(code: string) {
  return RTL_LANGUAGES.includes(code as LanguageCode)
}

export function getSupportedLanguages() {
  return INDIAN_LANGUAGES.map(lang => ({
    code: lang.code,
    name: lang.name,
    nativeName: lang.nativeName,
    rtl: lang.rtl,
  }))
}

export const LANGUAGE_GROUPS = {
  north: ['HI', 'PA', 'UR', 'KS', 'DOI', 'NE', 'SA'],
  south: ['TE', 'TA', 'KN', 'ML'],
  east: ['BN', 'OR', 'AS', 'MAI', 'SAT', 'BOD', 'MAN'],
  west: ['MR', 'GU', 'KOK', 'SD'],
  central: ['HI', 'SA'],
  panIndia: ['EN', 'HI', 'SA'],
} as const