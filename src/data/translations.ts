import type { Language } from '../types/app';

export interface TranslationPack {
  dir: 'ltr' | 'rtl';
  langName: string;
  greeting: string;
  brandSubtitle: string;
  offlineBanner: string;
  nav: {
    journeys: string;
    dining: string;
    tickets: string;
    guide: string;
    account: string;
    dev: string;
  };
  actions: {
    installApp: string;
    bookNow: string;
    manageBooking: string;
    switchToPilgrim: string;
    backToStudio: string;
    lockStudio: string;
    copyIban: string;
    copied: string;
    callOrganiser: string;
    whatsappOrganiser: string;
    openMapPin: string;
    selectMealsBooking: string;
    openQuranReader: string;
    openDiningHub: string;
  };
  sections: {
    heroEyebrow: string;
    heroTitle: string;
    heroDesc: string;
    makkahStay: string;
    madinahCoach: string;
    accommodationTiers: string;
    departureEyebrow: string;
    departureTitle: string;
    parkingWarning: string;
    coachArrives: string;
    reportAsr: string;
    latestDeparture: string;
    expectedReturn: string;
    guidelinesTitle: string;
    healthTitle: string;
    otherTripsTitle: string;
    startingFrom: string;
    diningTitle: string;
    ticketsTitle: string;
    guideTitle: string;
    accountTitle: string;
    devTitle: string;
    operatorFooter: string;
    liveEditBar: string;
  };
  superApp: {
    quranEyebrow: string;
    quranTitle: string;
    saveBookmark: string;
    searchSurahPlaceholder: string;
    murshidEyebrow: string;
    murshidTitle: string;
    murshidPlaceholder: string;
    askMurshidBtn: string;
    murshidShortBtn: string;
    qiblaEyebrow: string;
    qiblaTitle: string;
    tawafCounterTitle: string;
    duaEyebrow: string;
    duaTitle: string;
    diningEyebrow: string;
    diningTitle: string;
    reviewsTitle: string;
    ayahTitle: string;
  };
  status: {
    Confirmed: string;
    'Pending Payment': string;
    'Slip Uploaded': string;
    Cancelled: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationPack> = {
  en: {
    dir: 'ltr',
    langName: 'EN',
    greeting: 'Assalamu Alaikum, Welcome to Riyadh’s Trusted Umrah Companion',
    brandSubtitle: 'Operated by مؤسسة ماسة الأعمال للتجارة',
    offlineBanner: 'Offline Mode — Cached Passes & Guide Available',
    nav: {
      journeys: 'Journeys',
      dining: 'Dining',
      tickets: 'Tickets',
      guide: 'Guide',
      account: 'Account',
      dev: 'Dev',
    },
    actions: {
      installApp: 'Install App',
      bookNow: 'Reserve Seats',
      manageBooking: 'Manage Ticket',
      switchToPilgrim: 'Switch to Pilgrim View',
      backToStudio: 'Back to Organiser Studio',
      lockStudio: 'Lock Studio',
      copyIban: 'Copy IBAN',
      copied: 'Copied',
      callOrganiser: 'Call Organiser',
      whatsappOrganiser: 'WhatsApp Organiser',
      openMapPin: 'Open Google Maps Pin',
      selectMealsBooking: 'Select Meals During Booking',
      openQuranReader: 'Open 114-Surah Quran Reader',
      openDiningHub: 'Explore Indian & Sri Lankan Dining + Ziyarah Atlas',
    },
    sections: {
      heroEyebrow: 'Riyadh Departure · VIP 2026 Coach · Guided Ziyarah',
      heroTitle: 'Sacred Journeys to Makkah & Madeenah',
      heroDesc:
        'Departing Ar Rabwah, Riyadh every weekend with five-star hospitality, 24/7 private Haram shuttles, curated South Asian & Arabic dining, and attentive spiritual guidance.',
      makkahStay: 'Makkah Stay',
      madinahCoach: 'Madinah & Coach',
      accommodationTiers: 'ACCOMMODATION TIERS (PER PILGRIM)',
      departureEyebrow: 'Al Furqan Mosque near Chinese Park · Ar Rabwah, Riyadh',
      departureTitle: 'Official Departure & Parking Guide',
      parkingWarning:
        'DO NOT PARK IN FRONT OF THE MASJID or residential homes — use surrounding open streets around Al Furqan Mosque.',
      coachArrives: 'Coach Arrives',
      reportAsr: 'Report by Asr Adhan',
      latestDeparture: 'Latest Departure',
      expectedReturn: 'Expected Return',
      guidelinesTitle: 'Official Group Guidelines (1–9)',
      healthTitle: 'Health, Mask Safety & Beverage Flask Sharing',
      otherTripsTitle: 'Upcoming Departures & Seasonal Packages',
      startingFrom: 'Starting from',
      diningTitle: 'Curated Pilgrim Dining Add-Ons',
      ticketsTitle: 'Digital Boarding Passes & Self-Service',
      guideTitle: 'Nusuk-Grade Umrah Super-App & Haram Toolkit',
      accountTitle: 'App Installation, Preferences & Support',
      devTitle: 'Abu Asma Organiser Operations Studio',
      operatorFooter: 'Official Licensed Operator · مؤسسة ماسة الأعمال للتجارة · Riyadh, Saudi Arabia',
      liveEditBar: 'Live Edit Active — Click any text, photo, QR code, or map pin to edit',
    },
    superApp: {
      quranEyebrow: 'Complete 114 Surahs · Audio Reciters · Multi-Language Meaning',
      quranTitle: 'Noble Quran Reader & Tilawah Player',
      saveBookmark: 'Bookmark Surah',
      searchSurahPlaceholder: 'Search 114 Surahs by name or number...',
      murshidEyebrow: 'Madhhab-Aware Umrah Jurisprudence & Riyadh Trip Guide',
      murshidTitle: 'Abu Asma AI Murshid',
      murshidPlaceholder: 'Ask about Ihram, Miqat, Tawaf, Women rulings, Rawdah...',
      askMurshidBtn: 'Ask Murshid',
      murshidShortBtn: 'AI Murshid',
      qiblaEyebrow: 'Live True North Bearing & Sensor Lock',
      qiblaTitle: 'Qibla Compass',
      tawafCounterTitle: 'Digital 7-Lap Tawaf & Sa’i Counter',
      duaEyebrow: 'Hisn al-Muslim · Travel, Talbiyah, Haram & Rawdah',
      duaTitle: 'Sunnah Dua Library with Arabic Audio',
      diningEyebrow: 'Indian, Sri Lankan, Pakistani Dining & Dates Markets',
      diningTitle: 'South Asian Food & Landmarks Hub',
      reviewsTitle: 'Verified Pilgrim Family Reviews',
      ayahTitle: 'Ayah of the Day',
    },
    status: {
      Confirmed: 'Confirmed',
      'Pending Payment': 'Pending Payment',
      'Slip Uploaded': 'Slip Uploaded',
      Cancelled: 'Cancelled',
    },
  },
  ar: {
    dir: 'rtl',
    langName: 'العربية',
    greeting: 'السلام عليكم ورحمة الله وبركاته · رفيقكم الموثوق للعمرة والزيارة من الرياض',
    brandSubtitle: 'تشغيل مؤسسة ماسة الأعمال للتجارة',
    offlineBanner: 'وضع عدم الاتصال — التذاكر والدليل متاحان محلياً',
    nav: {
      journeys: 'الرحلات',
      dining: 'المطاعم',
      tickets: 'تذاكري',
      guide: 'الدليل',
      account: 'الحساب',
      dev: 'الإدارة',
    },
    actions: {
      installApp: 'تثبيت التطبيق',
      bookNow: 'احجز المقاعد',
      manageBooking: 'تعديل التذكرة',
      switchToPilgrim: 'عرض المعتمر',
      backToStudio: 'العودة لاستوديو الإدارة',
      lockStudio: 'قفل الاستوديو',
      copyIban: 'نسخ الآيبان',
      copied: 'تم النسخ',
      callOrganiser: 'اتصال بالمنظم',
      whatsappOrganiser: 'واتساب المنظم',
      openMapPin: 'فتح الموقع في خرائط جوجل',
      selectMealsBooking: 'اختيار الوجبات أثناء الحجز',
      openQuranReader: 'فتح مصحف السور ١١٤',
      openDiningHub: 'استكشاف المطاعم الهندية والسريلانكية ومعالم الزيارة',
    },
    sections: {
      heroEyebrow: 'انطلاق من الرياض · حافلة كبار الشخصيات ٢٠٢٦ · زيارة موجهة',
      heroTitle: 'رحلات ميسّرة ومباركة إلى مكة والمدينة',
      heroDesc:
        'انطلاق من حي الربوة بالرياض مع فنادق مختارة وخدمة نقل خاصة للحرم على مدار الساعة ووجبات مخصصة وإشراف إيماني متكامل.',
      makkahStay: 'إقامة مكة المكرمة',
      madinahCoach: 'المدينة والحافلة',
      accommodationTiers: 'فئات الغرف (للمعتمر الواحد)',
      departureEyebrow: 'مسجد الفرقان قرب الحديقة الصينية · حي الربوة، الرياض',
      departureTitle: 'الدليل الرسمي للانطلاق ومواقف السيارات',
      parkingWarning:
        'يُمنع الوقوف أمام المسجد أو أبواب منازل السكان — يرجى استخدام الشوارع المفتوحة المحيطة بمسجد الفرقان.',
      coachArrives: 'وصول الحافلة',
      reportAsr: 'الحضور قبل أذان العصر',
      latestDeparture: 'آخر موعد للانطلاق',
      expectedReturn: 'العودة المتوقعة',
      guidelinesTitle: 'التعليمات الرسمية للمجموعة (١–٩)',
      healthTitle: 'السلامة الصحية والكمامات ومشاركة الترمس',
      otherTripsTitle: 'الرحلات القادمة وباقات المواسم',
      startingFrom: 'تبدأ من',
      diningTitle: 'الوجبات الاختيارية للمعتمرين',
      ticketsTitle: 'بطاقات الصعود الرقمية والخدمة الذاتية',
      guideTitle: 'رفيق العمرة الشامل وأدوات الحرمين',
      accountTitle: 'تثبيت التطبيق والتفضيلات والدعم',
      devTitle: 'استوديو عمليات منظمي أبو أسماء',
      operatorFooter: 'المشغل الرسمي المعتمد · مؤسسة ماسة الأعمال للتجارة · الرياض، المملكة العربية السعودية',
      liveEditBar: 'التحرير المباشر مفعّل — اضغط على أي نص أو صورة أو رمز QR أو موقع للتعديل',
    },
    superApp: {
      quranEyebrow: '١١٤ سورة كاملة · تلاوات مختارة · المعاني والتفسير',
      quranTitle: 'القرآن الكريم والتلاوة الصوتية',
      saveBookmark: 'حفظ العلامة',
      searchSurahPlaceholder: 'ابحث في ١١٤ سورة بالاسم أو الرقم...',
      murshidEyebrow: 'مرشد فقه العمرة حسب المذهب ودليل رحلات الرياض',
      murshidTitle: 'المرشد الذكي لأبي أسماء',
      murshidPlaceholder: 'اسأل عن الإحرام، الميقات، الطواف، أحكام النساء، الروضة...',
      askMurshidBtn: 'اسأل المرشد',
      murshidShortBtn: 'المرشد الذكي',
      qiblaEyebrow: 'بوصلة القبلة الدقيقة ومعايرة الهاتف',
      qiblaTitle: 'اتجاه القبلة',
      tawafCounterTitle: 'عداد أشواط الطواف والسعي (٧ أشواط)',
      duaEyebrow: 'حصن المسلم · أدعية السفر والتلبية والحرم والروضة',
      duaTitle: 'مكتبة الأدعية النبوية بالصوت',
      diningEyebrow: 'المطاعم الهندية والسريلانكية والباكستانية وسوق التمور',
      diningTitle: 'دليل المطاعم ومعالم الزيارة',
      reviewsTitle: 'آراء عائلات المعتمرين الموثقة',
      ayahTitle: 'آية اليوم',
    },
    status: {
      Confirmed: 'مؤكد',
      'Pending Payment': 'بانتظار السداد',
      'Slip Uploaded': 'تم رفع الإيصال',
      Cancelled: 'ملغي',
    },
  },
  si: {
    dir: 'ltr',
    langName: 'සිංහල',
    greeting: 'අස්සලාමු අලයිකුම් · රියාද් සිට විශ්වාසවන්ත උම්රා සංචාරක සහායකයා',
    brandSubtitle: 'මෙහෙයවීම: مؤسسة ماسة الأعمال للتجارة',
    offlineBanner: 'නොබැඳි ප්‍රකාරය — සුරැකි ටිකට්පත් සහ මාර්ගෝපදේශය ලබාගත හැක',
    nav: {
      journeys: 'ගමන්',
      dining: 'ආහාර',
      tickets: 'ටිකට්',
      guide: 'මගපෙන්වීම',
      account: 'ගිණුම',
      dev: 'පාලනය',
    },
    actions: {
      installApp: 'යෙදුම ස්ථාපනය',
      bookNow: 'ආසන වෙන්කරන්න',
      manageBooking: 'ටිකට්පත සංස්කරණය',
      switchToPilgrim: 'වන්දනාකරු දසුනට',
      backToStudio: 'සංවිධායක පුවරුවට',
      lockStudio: 'පුවරුව අගුළුලන්න',
      copyIban: 'IBAN පිටපත් කරන්න',
      copied: 'පිටපත් විය',
      callOrganiser: 'සංවිධායක අමතන්න',
      whatsappOrganiser: 'WhatsApp පණිවිඩය',
      openMapPin: 'Google Maps ස්ථානය බලන්න',
      selectMealsBooking: 'වෙන්කිරීමේදී ආහාර තෝරන්න',
      openQuranReader: 'සූරා 114 අල්-කුර්ආන් කියවනය',
      openDiningHub: 'ඉන්දියානු සහ ශ්‍රී ලාංකික ආහාර සහ සියාරා ස්ථාන බලන්න',
    },
    sections: {
      heroEyebrow: 'රියාද් පිටත්වීම · VIP 2026 බස් රථය · මඟපෙන්වන සියාරා',
      heroTitle: 'මක්කම සහ මදීනාව වෙත ගෞරවනීය උම්රා ගමන්',
      heroDesc:
        'රියාද් අල්-රබ්වා සිට පැය 24 පුරා හරම් ප්‍රවාහනය, සුවපහසු හෝටල්, විශේෂ ආහාර සහ අධ්‍යාත්මික මඟපෙන්වීම සමඟ.',
      makkahStay: 'මක්කම නවාතැන',
      madinahCoach: 'මදීනාව සහ බස් රථය',
      accommodationTiers: 'කාමර වර්ග (වන්දනාකරුවෙකු සඳහා)',
      departureEyebrow: 'අල්-ෆුර්කාන් මස්ජිදය අසල · අල්-රබ්වා, රියාද්',
      departureTitle: 'නිල පිටත්වීම සහ වාහන නැවැත්වීමේ මාර්ගෝපදේශය',
      parkingWarning:
        'මස්ජිදය ඉදිරිපිට හෝ නිවාස ඉදිරිපිට වාහන නවතා නොතබන්න — අවට විවෘත වීදි භාවිතා කරන්න.',
      coachArrives: 'බස් රථය පැමිණීම',
      reportAsr: 'අසර් අදාන් වන විට පැමිණෙන්න',
      latestDeparture: 'අවසන් පිටත්වීම',
      expectedReturn: 'ආපසු පැමිණීම',
      guidelinesTitle: 'නිල කණ්ඩායම් උපදෙස් (1–9)',
      healthTitle: 'සෞඛ්‍ය ආරක්ෂාව සහ උණු පාන බෝතල් බෙදාගැනීම',
      otherTripsTitle: 'ඉදිරි ගමන් සහ වාරික පැකේජ',
      startingFrom: 'ආරම්භක මිල',
      diningTitle: 'වන්දනාකරුවන් සඳහා ආහාර ඇණවුම්',
      ticketsTitle: 'ඩිජිටල් බෝඩිං පත් සහ ස්වයං සේවාව',
      guideTitle: 'උම්රා සුපිරි මාර්ගෝපදේශය සහ හරම් මෙවලම්',
      accountTitle: 'යෙදුම ස්ථාපනය සහ සහාය',
      devTitle: 'අබු අස්මා සංවිධායක මෙහෙයුම් පුවරුව',
      operatorFooter: 'නිල මෙහෙයුම්කරු · مؤسسة ماسة الأعمال للتجارة · රියාද්, සෞදි අරාබිය',
      liveEditBar: 'සජීවී සංස්කරණය සක්‍රීයයි — ඕනෑම පෙළක්, ඡායාරූපයක්, QR කේතයක් හෝ ස්ථානයක් සංස්කරණය කරන්න',
    },
    superApp: {
      quranEyebrow: 'සම්පූර්ණ සූරා 114 · ශ්‍රව්‍ය පාරායනය · සිංහල සහ ඉංග්‍රීසි අර්ථ',
      quranTitle: 'ශුද්ධ වූ අල්-කුර්ආන් කියවනය',
      saveBookmark: 'පිටු සලකුණ සුරකින්න',
      searchSurahPlaceholder: 'සූරා නම හෝ අංකයෙන් සොයන්න...',
      murshidEyebrow: 'මස්හබ් අනුව උම්රා විධිවිධාන සහ රියාද් ගමන් උපදෙස්',
      murshidTitle: 'අබු අස්මා AI මුර්ෂිද්',
      murshidPlaceholder: 'ඉහ්රාම්, මීකාත්, තවාෆ්, කාන්තා විධිවිධාන ගැන අසන්න...',
      askMurshidBtn: 'අසන්න',
      murshidShortBtn: 'AI මුර්ෂිද්',
      qiblaEyebrow: 'නිවැරදි කිබ්ලා දිශාව සහ මාලිමා යන්ත්‍රය',
      qiblaTitle: 'කිබ්ලා මාලිමාව',
      tawafCounterTitle: 'ඩිජිටල් තවාෆ් සහ සඊ ගණනය (වට 7)',
      duaEyebrow: 'හිස්නුල් මුස්ලිම් · ගමන්, තල්බියා, හරම් සහ රව්දා දුආ',
      duaTitle: 'සුන්නා දුආ පුස්තකාලය (හඬ සමඟ)',
      diningEyebrow: 'ඉන්දියානු, ශ්‍රී ලාංකික, පකිස්තාන අවන්හල් සහ රටඉඳි වෙළඳපොළ',
      diningTitle: 'ආහාර සහ සියාරා ස්ථාන මධ්‍යස්ථානය',
      reviewsTitle: 'වන්දනාකරු පවුල්වල සැබෑ අදහස්',
      ayahTitle: 'දවසේ ආයතය',
    },
    status: {
      Confirmed: 'තහවුරුයි',
      'Pending Payment': 'ගෙවීම බලාපොරොත්තුවෙන්',
      'Slip Uploaded': 'රිසිට්පත උඩුගත කළා',
      Cancelled: 'අවලංගුයි',
    },
  },
  ta: {
    dir: 'ltr',
    langName: 'தமிழ்',
    greeting: 'அஸ்ஸலாமு அலைக்கும் · ரியாத் உம்ரா மற்றும் ஜியாரா பயணத் துணைவன்',
    brandSubtitle: 'நடத்துபவர்: مؤسسة ماسة الأعمال للتجارة',
    offlineBanner: 'ஆஃப்லைன் பயன்முறை — சேமித்த பாஸ்கள் & வழிகாட்டி கிடைக்கும்',
    nav: {
      journeys: 'பயணம்',
      dining: 'உணவு',
      tickets: 'டிக்கெட்',
      guide: 'வழிகாட்டி',
      account: 'கணக்கு',
      dev: 'நிர்வாகம்',
    },
    actions: {
      installApp: 'செயலி நிறுவுக',
      bookNow: 'இருக்கை பதிவு',
      manageBooking: 'டிக்கெட் திருத்துக',
      switchToPilgrim: 'பயணி பார்வைக்கு',
      backToStudio: 'நிர்வாக மையத்திற்கு',
      lockStudio: 'பூட்டுக',
      copyIban: 'IBAN நகலெடு',
      copied: 'நகலெடுக்கப்பட்டது',
      callOrganiser: 'அமைப்பாளரை அழைக்க',
      whatsappOrganiser: 'WhatsApp செய்தி',
      openMapPin: 'Google Maps இடத்தைத் திறக்க',
      selectMealsBooking: 'முன்பதிவின் போது உணவு தேர்வு செய்க',
      openQuranReader: '114 சூராக்கள் குர்ஆன் ஓதுவான்',
      openDiningHub: 'இந்திய & இலங்கை உணவகங்கள் மற்றும் ஜியாரா இடங்கள்',
    },
    sections: {
      heroEyebrow: 'ரியாத் புறப்பாடு · VIP 2026 பேருந்து · வழிகாட்டப்பட்ட ஜியாரா',
      heroTitle: 'மக்கா மற்றும் மதீனா புனித உம்ரா பயணங்கள்',
      heroDesc:
        'ரியாத் அல்-ரப்வாவிலிருந்து 24/7 ஹரம் ஷட்டில் சேவை, சிறந்த தங்குமிடம், விருப்ப உணவு வகைகள் மற்றும் ஆன்மீக வழிகாட்டுதலுடன்.',
      makkahStay: 'மக்கா தங்குமிடம்',
      madinahCoach: 'மதீனா & பேருந்து',
      accommodationTiers: 'அறை வகைகள் (ஒரு பயணிக்கு)',
      departureEyebrow: 'அல்-ஃபுர்கான் மஸ்ஜித் அருகில் · அல்-ரப்வா, ரியாத்',
      departureTitle: 'அதிகாரப்பூர்வ புறப்பாடு & பார்க்கிங் வழிகாட்டி',
      parkingWarning:
        'மஸ்ஜித் அல்லது வீடுகளின் முன் வாகனம் நிறுத்த வேண்டாம் — அல்-ஃபுர்கான் மஸ்ஜித்தைச் சுற்றியுள்ள திறந்த வீதிகளைப் பயன்படுத்தவும்.',
      coachArrives: 'பேருந்து வருகை',
      reportAsr: 'அஸர் பாங்குக்குள் வருகை',
      latestDeparture: 'இறுதிப் புறப்பாடு',
      expectedReturn: 'திரும்பும் நேரம்',
      guidelinesTitle: 'அதிகாரப்பூர்வ குழு விதிமுறைகள் (1–9)',
      healthTitle: 'சுகாதார பாதுகாப்பு & தேநீர் பிளாஸ்க் பகிர்வு',
      otherTripsTitle: 'வரவிருக்கும் பயணங்கள் & தொகுப்புகள்',
      startingFrom: 'தொடக்க விலை',
      diningTitle: 'பயணிகளுக்கான உணவுத் தேர்வுகள்',
      ticketsTitle: 'டிஜிட்டல் போர்டிங் பாஸ் & சுய சேவை',
      guideTitle: 'உம்ரா சூப்பர் வழிகாட்டி & ஹரம் கருவிகள்',
      accountTitle: 'செயலி நிறுவல் & உதவி மையம்',
      devTitle: 'அபு அஸ்மா அமைப்பாளர் செயல்பாட்டு மையம்',
      operatorFooter: 'அதிகாரப்பூர்வ அமைப்பாளர் · مؤسسة ماسة الأعمال للتجارة · ரியாத், சவூதி அரேபியா',
      liveEditBar: 'நேரடி திருத்தம் செயலில் — எந்த உரை, புகைப்படம், QR அல்லது இடத்தையும் கிளிக் செய்து திருத்தவும்',
    },
    superApp: {
      quranEyebrow: 'முழு 114 சூராக்கள் · ஓதுவார் ஒலி · தமிழ் & ஆங்கிலப் பொருள்',
      quranTitle: 'திருக்குர்ஆன் ஓதுவான் & பாராயணம்',
      saveBookmark: 'புக்மார்க் செய்க',
      searchSurahPlaceholder: 'சூரா பெயர் அல்லது எண்ணைத் தேடுக...',
      murshidEyebrow: 'மத்ஹப் அடிப்படையிலான உம்ரா சட்டங்கள் & ரியாத் வழிகாட்டி',
      murshidTitle: 'அபு அஸ்மா AI முர்ஷித்',
      murshidPlaceholder: 'இஹ்ராம், மீக்காத், தவாஃப், பெண்கள் சட்டங்கள் பற்றி கேளுங்கள்...',
      askMurshidBtn: 'கேளுங்கள்',
      murshidShortBtn: 'AI முர்ஷித்',
      qiblaEyebrow: 'துல்லியமான கிப்லா திசை & திசைகாட்டி',
      qiblaTitle: 'கிப்லா திசைகாட்டி',
      tawafCounterTitle: 'டிஜிட்டல் தவாஃப் & ஸஈ எண்ணிக்கை (7 சுற்றுகள்)',
      duaEyebrow: 'ஹிஸ்னுல் முஸ்லிம் · பயணம், தல்பியா, ஹரம் & ரவ்தா துஆக்கள்',
      duaTitle: 'ஒலி வசதியுடன் கூடிய சுன்னா துஆ நூலகம்',
      diningEyebrow: 'இந்திய, இலங்கை, பாகிஸ்தான் உணவகங்கள் & பேரீச்சம்பழ சந்தை',
      diningTitle: 'தெற்காசிய உணவு & ஜியாரா மையம்',
      reviewsTitle: 'பயணி குடும்பங்களின் சான்றளிக்கப்பட்ட கருத்துகள்',
      ayahTitle: 'இன்றைய வசனம்',
    },
    status: {
      Confirmed: 'உறுதிசெய்யப்பட்டது',
      'Pending Payment': 'கட்டணம் நிலுவை',
      'Slip Uploaded': 'ரசீது பதிவேற்றப்பட்டது',
      Cancelled: 'ரத்துசெய்யப்பட்டது',
    },
  },
};
