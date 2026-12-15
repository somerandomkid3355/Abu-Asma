import type { Language } from '../types/app';

export interface TranslationPack {
  dir: 'ltr' | 'rtl';
  langName: string;
  greeting: string;
  brandSubtitle: string;
  nav: {
    journeys: string;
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
  };
  sections: {
    heroEyebrow: string;
    heroTitle: string;
    heroDesc: string;
    departureTitle: string;
    parkingWarning: string;
    guidelinesTitle: string;
    healthTitle: string;
    otherTripsTitle: string;
    diningTitle: string;
    ticketsTitle: string;
    guideTitle: string;
    accountTitle: string;
    devTitle: string;
    operatorFooter: string;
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
    nav: {
      journeys: 'Journeys',
      tickets: 'My Tickets',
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
    },
    sections: {
      heroEyebrow: 'Riyadh Departure · VIP 2026 Coach · Guided Ziyarah',
      heroTitle: 'Sacred Journeys to Makkah & Madeenah',
      heroDesc:
        'Departing Ar Rabwah, Riyadh every weekend with five-star hospitality, 24/7 private Haram shuttles, curated South Asian & Arabic dining, and attentive spiritual guidance.',
      departureTitle: 'Riyadh Departure, Boarding & Parking Pins',
      parkingWarning:
        'DO NOT PARK IN FRONT OF THE MASJID or residential homes — use the designated official parking pin.',
      guidelinesTitle: 'Official Group Guidelines (1–9)',
      healthTitle: 'Health, Mask Safety & Beverage Flask Sharing',
      otherTripsTitle: 'Upcoming Departures & Seasonal Packages',
      diningTitle: 'Curated Pilgrim Dining Add-Ons',
      ticketsTitle: 'Digital Boarding Passes & Self-Service',
      guideTitle: 'Umrah Companion & Haram Toolkit',
      accountTitle: 'App Installation, Preferences & Support',
      devTitle: 'Abu Asma Organiser Operations Studio',
      operatorFooter: 'Official Licensed Operator · مؤسسة ماسة الأعمال للتجارة · Riyadh, Saudi Arabia',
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
    nav: {
      journeys: 'الرحلات',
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
    },
    sections: {
      heroEyebrow: 'انطلاق من الرياض · حافلة كبار الشخصيات ٢٠٢٦ · زيارة موجهة',
      heroTitle: 'رحلات ميسّرة ومباركة إلى مكة والمدينة',
      heroDesc:
        'انطلاق من حي الربوة بالرياض مع فنادق مختارة وخدمة نقل خاصة للحرم على مدار الساعة ووجبات مخصصة وإشراف إيماني متكامل.',
      departureTitle: 'مواقع الانطلاق والركوب والمواقف المعتمدة بالرياض',
      parkingWarning:
        'يُمنع الوقوف أمام المسجد أو منازل السكان — يرجى استخدام موقع المواقف الرسمي المخصص.',
      guidelinesTitle: 'التعليمات الرسمية للمجموعة (١–٩)',
      healthTitle: 'السلامة الصحية والكمامات ومشاركة الترمس',
      otherTripsTitle: 'الرحلات القادمة وباقات المواسم',
      diningTitle: 'الوجبات الاختيارية للمعتمرين',
      ticketsTitle: 'بطاقات الصعود الرقمية والخدمة الذاتية',
      guideTitle: 'رفيق العمرة وأدوات الحرمين',
      accountTitle: 'تثبيت التطبيق والتفضيلات والدعم',
      devTitle: 'استوديو عمليات منظمي أبو أسماء',
      operatorFooter: 'المشغل الرسمي المعتمد · مؤسسة ماسة الأعمال للتجارة · الرياض، المملكة العربية السعودية',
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
    nav: {
      journeys: 'ගමන්',
      tickets: 'ටිකට්පත්',
      guide: 'මාර්ගෝපදේශ',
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
    },
    sections: {
      heroEyebrow: 'රියාද් පිටත්වීම · VIP 2026 බස් රථය · මඟපෙන්වන සියාරා',
      heroTitle: 'මක්කම සහ මදීනාව වෙත ගෞරවනීය උම්රා ගමන්',
      heroDesc:
        'රියාද් අල්-රබ්වා සිට පැය 24 පුරා හරම් ප්‍රවාහනය, සුවපහසු හෝටල්, විශේෂ ආහාර සහ අධ්‍යාත්මික මඟපෙන්වීම සමඟ.',
      departureTitle: 'රියාද් පිටත්වීමේ ස්ථානය සහ වාහන නැවැත්වීම',
      parkingWarning:
        'මස්ජිදය ඉදිරිපිට හෝ නිවාස ඉදිරිපිට වාහන නවතා නොතබන්න — නිල රථගාල් ස්ථානය භාවිතා කරන්න.',
      guidelinesTitle: 'නිල කණ්ඩායම් උපදෙස් (1–9)',
      healthTitle: 'සෞඛ්‍ය ආරක්ෂාව සහ උණු පාන බෝතල් බෙදාගැනීම',
      otherTripsTitle: 'ඉදිරි ගමන් සහ වාරික පැකේජ',
      diningTitle: 'වන්දනාකරුවන් සඳහා ආහාර ඇණවුම්',
      ticketsTitle: 'ඩිජිටල් බෝඩිං පත් සහ ස්වයං සේවාව',
      guideTitle: 'උම්රා සහායකයා සහ හරම් මෙවලම්',
      accountTitle: 'යෙදුම ස්ථාපනය සහ සහාය',
      devTitle: 'අබු අස්මා සංවිධායක මෙහෙයුම් පුවරුව',
      operatorFooter: 'නිල මෙහෙයුම්කරු · مؤسسة ماسة الأعمال للتجارة · රියාද්, සෞදි අරාබිය',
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
    nav: {
      journeys: 'பயணங்கள்',
      tickets: 'டிக்கெட்டுகள்',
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
    },
    sections: {
      heroEyebrow: 'ரியாத் புறப்பாடு · VIP 2026 பேருந்து · வழிகாட்டப்பட்ட ஜியாரா',
      heroTitle: 'மக்கா மற்றும் மதீனா புனித உம்ரா பயணங்கள்',
      heroDesc:
        'ரியாத் அல்-ரப்வாவிலிருந்து 24/7 ஹரம் ஷட்டில் சேவை, சிறந்த தங்குமிடம், விருப்ப உணவு வகைகள் மற்றும் ஆன்மீக வழிகாட்டுதலுடன்.',
      departureTitle: 'ரியாத் புறப்பாடு, பேருந்து & பார்க்கிங் இடங்கள்',
      parkingWarning:
        'மஸ்ஜித் அல்லது வீடுகளின் முன் வாகனம் நிறுத்த வேண்டாம் — அதிகாரப்பூர்வ பார்க்கிங் இடத்தை பயன்படுத்தவும்.',
      guidelinesTitle: 'அதிகாரப்பூர்வ குழு விதிமுறைகள் (1–9)',
      healthTitle: 'சுகாதார பாதுகாப்பு & தேநீர் பிளாஸ்க் பகிர்வு',
      otherTripsTitle: 'வரவிருக்கும் பயணங்கள் & தொகுப்புகள்',
      diningTitle: 'பயணிகளுக்கான உணவுத் தேர்வுகள்',
      ticketsTitle: 'டிஜிட்டல் போர்டிங் பாஸ் & சுய சேவை',
      guideTitle: 'உம்ரா வழிகாட்டி & ஹரம் கருவிகள்',
      accountTitle: 'செயலி நிறுவல் & உதவி மையம்',
      devTitle: 'அபு அஸ்மா அமைப்பாளர் செயல்பாட்டு மையம்',
      operatorFooter: 'அதிகாரப்பூர்வ அமைப்பாளர் · مؤسسة ماسة الأعمال للتجارة · ரியாத், சவூதி அரேபியா',
    },
    status: {
      Confirmed: 'உறுதிசெய்யப்பட்டது',
      'Pending Payment': 'கட்டணம் நிலுவை',
      'Slip Uploaded': 'ரசீது பதிவேற்றப்பட்டது',
      Cancelled: 'ரத்துசெய்யப்பட்டது',
    },
  },
};
