/* ==========================================================================
   Bharat News - Language Configuration
   Supports 13 Indian languages + English
   ========================================================================== */

const LANGUAGES = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇮🇳',
    script: 'Latin',
    direction: 'ltr',
    fontFamily: 'Inter',
    dateFormat: 'MMM d, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    script: 'Devanagari',
    direction: 'ltr',
    fontFamily: 'Noto Sans Devanagari',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    flag: '🇮🇳',
    script: 'Bengali',
    direction: 'ltr',
    fontFamily: 'Noto Sans Bengali',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    flag: '🇮🇳',
    script: 'Telugu',
    direction: 'ltr',
    fontFamily: 'Noto Sans Telugu',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    flag: '🇮🇳',
    script: 'Devanagari',
    direction: 'ltr',
    fontFamily: 'Noto Sans Devanagari',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    flag: '🇮🇳',
    script: 'Tamil',
    direction: 'ltr',
    fontFamily: 'Noto Sans Tamil',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    flag: '🇮🇳',
    script: 'Gujarati',
    direction: 'ltr',
    fontFamily: 'Noto Sans Gujarati',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    flag: '🇮🇳',
    script: 'Kannada',
    direction: 'ltr',
    fontFamily: 'Noto Sans Kannada',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'ml',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    flag: '🇮🇳',
    script: 'Malayalam',
    direction: 'ltr',
    fontFamily: 'Noto Sans Malayalam',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'pa',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    flag: '🇮🇳',
    script: 'Gurmukhi',
    direction: 'ltr',
    fontFamily: 'Noto Sans Gurmukhi',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'or',
    name: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    flag: '🇮🇳',
    script: 'Odia',
    direction: 'ltr',
    fontFamily: 'Noto Sans Oriya',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'as',
    name: 'Assamese',
    nativeName: 'অসমীয়া',
    flag: '🇮🇳',
    script: 'Bengali',
    direction: 'ltr',
    fontFamily: 'Noto Sans Bengali',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: false
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    flag: '🇮🇳',
    script: 'Arabic',
    direction: 'rtl',
    fontFamily: 'Noto Sans Arabic',
    dateFormat: 'd MMMM, yyyy',
    timeFormat: 'h:mm a',
    rtl: true
  }
];

// Language metadata for UI
const LANGUAGE_META = {
  // Language codes mapped to regions/states
  regions: {
    hi: ['Delhi', 'Uttar Pradesh', 'Bihar', 'Madhya Pradesh', 'Rajasthan', 'Haryana', 'Himachal Pradesh', 'Uttarakhand', 'Jharkhand', 'Chhattisgarh'],
    bn: ['West Bengal', 'Tripura', 'Assam (Barak Valley)'],
    te: ['Andhra Pradesh', 'Telangana'],
    mr: ['Maharashtra', 'Goa', 'Dadra and Nagar Haveli', 'Daman and Diu'],
    ta: ['Tamil Nadu', 'Puducherry'],
    gu: ['Gujarat', 'Dadra and Nagar Haveli', 'Daman and Diu'],
    kn: ['Karnataka'],
    ml: ['Kerala', 'Lakshadweep', 'Puducherry (Mahe)'],
    pa: ['Punjab', 'Chandigarh', 'Haryana', 'Delhi'],
    or: ['Odisha'],
    as: ['Assam'],
    ur: ['Jammu & Kashmir', 'Telangana', 'Uttar Pradesh', 'Bihar', 'Delhi']
  },

  // Script information
  scripts: {
    'Devanagari': ['hi', 'mr'],
    'Bengali': ['bn', 'as'],
    'Telugu': ['te'],
    'Tamil': ['ta'],
    'Gujarati': ['gu'],
    'Kannada': ['kn'],
    'Malayalam': ['ml'],
    'Gurmukhi': ['pa'],
    'Odia': ['or'],
    'Arabic': ['ur'],
    'Latin': ['en']
  },

  // Official language status
  official: {
    national: ['hi', 'en'],
    scheduled: ['hi', 'bn', 'te', 'mr', 'ta', 'gu', 'kn', 'ml', 'pa', 'or', 'as', 'ur'],
    classical: ['ta', 'sa', 'kn', 'te', 'ml', 'or']
  }
};

// Translation strings for UI
const TRANSLATIONS = {
  en: {
    // General
    'site-name': 'Bharat News',
    'tagline': 'Voice of India',
    'live': 'LIVE',
    'just-now': 'Just now',
    'breaking': 'BREAKING:',
    'breaking-news': 'BREAKING NEWS',
    'featured': 'Featured',
    'read-more': 'Read Full Story',
    'top-stories': 'Top Stories',
    'view-all': 'View All',
    'search': 'Search News',
    'category': 'Category',
    'language': 'Language',
    'date-range': 'Date Range',
    'all-categories': 'All Categories',
    'all-languages': 'All Languages',
    'any-time': 'Any Time',
    'today': 'Today',
    'this-week': 'This Week',
    'this-month': 'This Month',
    'sort-by': 'Sort by',
    'relevance': 'Relevance',
    'newest': 'Newest First',
    'oldest': 'Oldest First',
    'most-popular': 'Most Popular',
    'trending-searches': 'Trending Searches',
    'recent-searches': 'Recent Searches',
    'email': 'Email Address',
    'email-help': 'Enter your email address to subscribe',
    'preferred-language': 'Preferred Language',
    'subscribe': 'Subscribe',
    'newsletter-note': 'We respect your privacy. Unsubscribe anytime.',
    'newsletter-title': 'Stay Informed',
    'newsletter-desc': 'Get the latest news delivered straight to your inbox in your preferred language',
    'quick-links': 'Quick Links',
    'languages': 'Languages',
    'states': 'States',
    'legal': 'Legal',
    'privacy-policy': 'Privacy Policy',
    'terms-of-service': 'Terms of Service',
    'editorial-policy': 'Editorial Policy',
    'corrections': 'Corrections',
    'contact-us': 'Contact Us',
    'advertise': 'Advertise',
    'careers': 'Careers',
    'sitemap': 'Sitemap',
    'footer-tagline': "India's most trusted multilingual news platform delivering accurate, unbiased news in 13 Indian languages.",
    'all-rights': 'All rights reserved.',
    'made-in-india': 'Made in India 🇮🇳',
    'secure': 'Secure & Encrypted',
    'cookies-title': 'We Value Your Privacy',
    'cookies-desc': 'We use cookies to enhance your experience, analyze traffic, and personalize content. By clicking "Accept All", you consent to our use of cookies.',
    'accept-all': 'Accept All',
    'reject-all': 'Reject All',
    'customize': 'Customize',

    // Categories
    'home': 'Home',
    'national': 'National',
    'international': 'International',
    'politics': 'Politics',
    'business': 'Business',
    'sports': 'Sports',
    'entertainment': 'Entertainment',
    'technology': 'Technology',
    'health': 'Health',
    'opinion': 'Opinion',
    'more': 'More',
    'education': 'Education',
    'lifestyle': 'Lifestyle',
    'auto': 'Auto',
    'travel': 'Travel',
    'food': 'Food',
    'faith': 'Faith',

    // Language names
    'english': 'English',
    'hindi': 'Hindi',
    'bengali': 'Bengali',
    'telugu': 'Telugu',
    'marathi': 'Marathi',
    'tamil': 'Tamil',
    'gujarati': 'Gujarati',
    'kannada': 'Kannada',
    'malayalam': 'Malayalam',
    'punjabi': 'Punjabi',
    'odia': 'Odia',
    'assamese': 'Assamese',
    'urdu': 'Urdu'
  },
  hi: {
    'site-name': 'भारत न्यूज़',
    'tagline': 'भारत की आवाज़',
    'live': 'लाइव',
    'just-now': 'अभी-अभी',
    'breaking': 'ब्रेकिंग:',
    'breaking-news': 'ब्रेकिंग न्यूज़',
    'featured': 'प्रमुख',
    'read-more': 'पूरी खबर पढ़ें',
    'top-stories': 'प्रमुख खबरें',
    'view-all': 'सभी देखें',
    'search': 'समाचार खोजें',
    'category': 'श्रेणी',
    'language': 'भाषा',
    'date-range': 'दिनांक सीमा',
    'all-categories': 'सभी श्रेणियाँ',
    'all-languages': 'सभी भाषाएँ',
    'any-time': 'कभी भी',
    'today': 'आज',
    'this-week': 'इस सप्ताह',
    'this-month': 'इस महीने',
    'sort-by': 'क्रमबद्ध करें',
    'relevance': 'प्रासंगिकता',
    'newest': 'नवीनतम पहले',
    'oldest': 'सबसे पुराना पहले',
    'most-popular': 'सबसे लोकप्रिय',
    'trending-searches': 'लोकप्रिय खोजें',
    'recent-searches': 'हाल की खोजें',
    'email': 'ईमेल पता',
    'email-help': 'सदस्यता के लिए अपना ईमेल दर्ज करें',
    'preferred-language': 'पसंदीदा भाषा',
    'subscribe': 'सदस्यता लें',
    'newsletter-note': 'हम आपकी गोपनीयता का सम्मान करते हैं। कभी भी अनसब्सक्राइब करें।',
    'newsletter-title': 'जानकार रहें',
    'newsletter-desc': 'अपनी पसंदीदा भाषा में नवीनतम समाचार सीधे अपने इनबॉक्स में प्राप्त करें',
    'quick-links': 'त्वरित लिंक',
    'languages': 'भाषाएँ',
    'states': 'राज्य',
    'legal': 'कानूनी',
    'privacy-policy': 'गोपनीयता नीति',
    'terms-of-service': 'सेवा की शर्तें',
    'editorial-policy': 'संपादकीय नीति',
    'corrections': 'सुधार',
    'contact-us': 'संपर्क करें',
    'advertise': 'विज्ञापन दें',
    'careers': 'करियर',
    'sitemap': 'साइटमैप',
    'footer-tagline': '13 भारतीय भाषाओं में सटीक, निष्पक्ष समाचार प्रदान करने वाला भारत का सबसे विश्वसनीय बहुभाषी समाचार मंच।',
    'all-rights': 'सर्वाधिकार सुरक्षित।',
    'made-in-india': 'भारत में निर्मित 🇮🇳',
    'secure': 'सुरक्षित और एन्क्रिप्टेड',
    'cookies-title': 'हम आपकी गोपनीयता को महत्व देते हैं',
    'cookies-desc': 'हम आपके अनुभव को बेहतर बनाने, ट्रैफिक का विश्लेषण करने और सामग्री को निजीकृत करने के लिए कुकीज़ का उपयोग करते हैं। "सभी स्वीकार करें" पर क्लिक करके, आप हमारे कुकीज़ के उपयोग के लिए सहमति देते हैं।',
    'accept-all': 'सभी स्वीकार करें',
    'reject-all': 'सभी अस्वीकार करें',
    'customize': 'अनुकूलित करें',

    'home': 'होम',
    'national': 'राष्ट्रीय',
    'international': 'अंतरराष्ट्रीय',
    'politics': 'राजनीति',
    'business': 'व्यापार',
    'sports': 'खेल',
    'entertainment': 'मनोरंजन',
    'technology': 'प्रौद्योगिकी',
    'health': 'स्वास्थ्य',
    'opinion': 'राय',
    'more': 'अधिक',
    'education': 'शिक्षा',
    'lifestyle': 'जीवन शैली',
    'auto': 'ऑटो',
    'travel': 'यात्रा',
    'food': 'भोजन',
    'faith': 'आस्था',

    'english': 'अंग्रेज़ी',
    'hindi': 'हिन्दी',
    'bengali': 'बांग्ला',
    'telugu': 'तेलुगु',
    'marathi': 'मराठी',
    'tamil': 'तमिल',
    'gujarati': 'गुजराती',
    'kannada': 'कन्नड़',
    'malayalam': 'मलयालम',
    'punjabi': 'पंजाबी',
    'odia': 'ओडिया',
    'assamese': 'असमिया',
    'urdu': 'उर्दू'
  },
  bn: {
    'site-name': 'ভারত নিউজ',
    'tagline': 'ভারতের কণ্ঠস্বর',
    'live': 'লাইভ',
    'just-now': 'এখনই',
    'breaking': 'ব্রেকিং:',
    'breaking-news': 'ব্রেকিং নিউজ',
    'featured': 'প্রধান',
    'read-more': 'পুরো খবর পড়ুন',
    'top-stories': 'প্রধান খবরগুলো',
    'view-all': 'সব দেখুন',
    'search': 'সংবাদ খুঁজুন',
    'category': 'বিভাগ',
    'language': 'ভাষা',
    'date-range': 'তারিখের সীমা',
    'all-categories': 'সभी বিভাগ',
    'all-languages': 'সभी ভাষা',
    'any-time': 'যেকোনো সময়',
    'today': 'আজ',
    'this-week': 'এই সপ্তাহে',
    'this-month': 'এই মাসে',
    'sort-by': 'क्रमবদ্ধ করুন',
    'relevance': 'প্রাসঙ্গিকতা',
    'newest': 'নতুন আগে',
    'oldest': 'পুরানো আগে',
    'most-popular': 'সর্বাধিক জনপ্রিয়',
    'trending-searches': 'প্রচলিত অনুসন্ধান',
    'recent-searches': 'সাম্প্রতিক অনুসন্ধান',
    'email': 'ইমেল ঠিকানা',
    'email-help': 'সাবস্ক্রাইব করার জন্য আপনার ইমেল দিন',
    'preferred-language': 'পছন্দের ভাষা',
    'subscribe': 'সাবস্ক্রাইব করুন',
    'newsletter-note': 'আমরা আপনার গোপনীয়তার সম্মান করি। যেকোনো সময় আনসাবস্ক্রাইব করুন।',
    'newsletter-title': 'জানकार থাকুন',
    'newsletter-desc': 'আপনার পছন্দের ভাষায় সর্বশেষ খবর সরাসরি আপনার ইনবক্সে পান',
    'quick-links': 'দ্রুত লিংক',
    'languages': 'ভাষা',
    'states': 'রাজ্য',
    'legal': 'আইনি',
    'privacy-policy': 'গোপনীয়তা নীতি',
    'terms-of-service': 'সেবার শর্তাবলী',
    'editorial-policy': 'সম্পাদকীয় নীতি',
    'corrections': 'সংশোধন',
    'contact-us': 'যোগাযোগ করুন',
    'advertise': 'বিজ্ঞাপন দিন',
    'careers': 'ক্যারিয়ার',
    'sitemap': 'সাইটম্যাপ',
    'footer-tagline': '১৩টি ভারতীয় ভাষায় নির্ভুল, পক্ষপাতমুক্ত সংবাদ দানকারী ভারতের সবচেয়ে বিশ্বস্ত বহুভাষিক সংবাদ প্ল্যাটফর্ম।',
    'all-rights': 'সর্বাধিকার সংরক্ষিত।',
    'made-in-india': 'ভারতে নির্মিত 🇮🇳',
    'secure': 'নিরাপদ এবং এনক্রিপ্টেড',
    'cookies-title': 'আমরা আপনার গোপনীয়তাকে গুরুত্ব দি',
    'cookies-desc': 'আমরা আপনার অভিজ্ঞতা উন্নত করতে, ট্রাফিক বিশ্লেষণ করতে এবং বিষয়বস্তু ব্যক্তিগত করতে কুকিজ ব্যবহার করি। "সব গ্রহণ করুন" ক্লিক করে, আপনি আমাদের কুকিজ ব্যবহারের সাথে সন্মত হন।',
    'accept-all': 'সব গ্রহণ করুন',
    'reject-all': 'সব প্রত্যাখ্যান করুন',
    'customize': 'অনুকূল করুন',

    'home': 'হোম',
    'national': 'জাতীয়',
    'international': 'আন্তর্জাতিক',
    'politics': 'রাজনীতি',
    'business': 'ব্যবসা',
    'sports': 'খেলাধুলা',
    'entertainment': 'বিনোদন',
    'technology': 'প্রযুক্তি',
    'health': 'স্বাস্থ্য',
    'opinion': 'মতামত',
    'more': 'আরো',
    'education': 'শিক্ষা',
    'lifestyle': 'জীবনশৈলী',
    'auto': 'অটো',
    'travel': 'ভ্রমণ',
    'food': 'খাবার',
    'faith': 'বিশ্বাস',

    'english': 'ইংরেজি',
    'hindi': 'হিন্দি',
    'bengali': 'বাংলা',
    'telugu': 'তেলুগু',
    'marathi': 'মরাঠি',
    'tamil': 'তামিল',
    'gujarati': 'গুজরাতি',
    'kannada': 'কন্নಡ',
    'malayalam': 'মলয়ালাম',
    'punjabi': 'পাঞ্জাবি',
    'odia': 'ওড়িয়া',
    'assamese': 'অসমীয়া',
    'urdu': 'উর্দু'
  }
  // Additional languages can be added here following the same pattern
};

// Default to English for missing translations
function getTranslation(key, lang = 'en') {
  const translations = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return translations[key] || TRANSLATIONS.en[key] || key;
}

// Get language by code
function getLanguage(code) {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
}

// Get all language codes
function getLanguageCodes() {
  return LANGUAGES.map(l => l.code);
}

// Get languages for a region/state
function getLanguagesForRegion(region) {
  const codes = [];
  for (const [code, regions] of Object.entries(LANGUAGE_META.regions)) {
    if (regions.includes(region)) codes.push(code);
  }
  return codes.map(getLanguage);
}

// Check if RTL
function isRTL(langCode) {
  const lang = getLanguage(langCode);
  return lang.rtl;
}

// Format date for language
function formatDate(date, langCode = 'en') {
  const lang = getLanguage(langCode);
  try {
    return new Intl.DateTimeFormat(lang.code === 'en' ? 'en-US' : `${lang.code}-IN`, {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}

// Format time for language
function formatTime(date, langCode = 'en') {
  const lang = getLanguage(langCode);
  try {
    return new Intl.DateTimeFormat(lang.code === 'en' ? 'en-US' : `${lang.code}-IN`, {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  } catch {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}

// Format relative time
function formatRelativeTime(date, langCode = 'en') {
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  const t = (key) => getTranslation(key, langCode);

  if (minutes < 1) return t('just-now');
  if (minutes < 60) return `${minutes} ${t(minutes === 1 ? 'min-ago' : 'mins-ago')}`;
  if (hours < 24) return `${hours} ${t(hours === 1 ? 'hour-ago' : 'hours-ago')}`;
  if (days < 7) return `${days} ${t(days === 1 ? 'day-ago' : 'days-ago')}`;
  return formatDate(date, langCode);
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LANGUAGES,
    LANGUAGE_META,
    TRANSLATIONS,
    getTranslation,
    getLanguage,
    getLanguageCodes,
    getLanguagesForRegion,
    isRTL,
    formatDate,
    formatTime,
    formatRelativeTime
  };
}