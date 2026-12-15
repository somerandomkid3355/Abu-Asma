import type {
  AppSettings,
  Booking,
  HotelRequestState,
  MealItem,
  SeatChangeRequestItem,
  Trip,
} from '../types/app';

export const BRAND_LOGO_URL = '/assets/aistudio/logo_a4ffc239.jpg';

export const IMAGES = {
  makkahHaram: '/src/assets/images/makkah_haram_twilight_1797322938127.jpg',
  madinahCourtyard: '/src/assets/images/madinah_nabawi_courtyard_1797322937665.jpg',
  makkahSuite: '/src/assets/images/makkah_luxury_suite_1797322938158.jpg',
  vipCoach: '/src/assets/images/vip_pilgrimage_coach_1797322937923.jpg',
};

export const MAP_PINS = {
  departureMasjid: 'https://maps.app.goo.gl/jE1GgcuFqB6vu7Ti8',
  busBoarding: 'https://g.co/kgs/aoAAzp',
  officialParking: 'https://maps.app.goo.gl/vR877iX3naY8sDKd7',
};

export const OFFICIAL_MEALS: MealItem[] = [
  {
    id: 'fri-lunch-chicken',
    dayLabel: 'Friday lunch',
    city: 'Makkah',
    name: 'Biryani Chicken',
    shortLabel: 'Fri Lunch · Chicken Biryani',
    price: 15,
  },
  {
    id: 'fri-lunch-beef',
    dayLabel: 'Friday lunch',
    city: 'Makkah',
    name: 'Biryani Beef',
    shortLabel: 'Fri Lunch · Beef Biryani',
    price: 15,
  },
  {
    id: 'fri-dinner-roti',
    dayLabel: 'Friday dinner',
    city: 'Makkah',
    name: 'Roti Beef',
    shortLabel: 'Fri Dinner · Roti Beef',
    price: 13,
  },
  {
    id: 'fri-dinner-hoppers',
    dayLabel: 'Friday dinner',
    city: 'Makkah',
    name: 'String Hoppers Beef',
    shortLabel: 'Fri Dinner · String Hoppers',
    price: 13,
  },
  {
    id: 'sat-bfast-idli',
    dayLabel: 'Saturday Breakfast',
    city: 'Makkah',
    name: 'Idli Set',
    shortLabel: 'Sat Bfast · Idli Set',
    price: 8,
  },
  {
    id: 'sat-bfast-ghee',
    dayLabel: 'Saturday Breakfast',
    city: 'Makkah',
    name: 'Ghee Roast',
    shortLabel: 'Sat Bfast · Ghee Roast',
    price: 8,
  },
  {
    id: 'sat-bfast-masala',
    dayLabel: 'Saturday Breakfast',
    city: 'Makkah',
    name: 'Masala Dosa',
    shortLabel: 'Sat Bfast · Masala Dosa',
    price: 8,
  },
  {
    id: 'sat-lunch-beef',
    dayLabel: 'Saturday Lunch',
    city: 'Madeenah',
    name: 'Biryani Beef',
    shortLabel: 'Sat Lunch · Madeenah Beef Biryani',
    price: 17,
  },
  {
    id: 'sat-dinner-roti',
    dayLabel: 'Saturday Dinner',
    city: 'Madeenah',
    name: 'Roti Beef',
    shortLabel: 'Sat Dinner · Madeenah Roti Beef',
    price: 14,
  },
  {
    id: 'sat-dinner-hoppers',
    dayLabel: 'Saturday Dinner',
    city: 'Madeenah',
    name: 'String Hoppers Beef',
    shortLabel: 'Sat Dinner · Madeenah Hoppers',
    price: 14,
  },
];

export const INITIAL_TRIPS: Trip[] = [
  {
    id: 'trip-dec-24',
    title: 'Makkah & Madeenah Royal Ziyarah (24th Dec)',
    subtitle: 'Featured Departure · 24/7 Private AC Haram Shuttle · Guided Ziyarah',
    dateLabel: 'Thu 24 Dec 2026',
    departureTime: '03:00 PM',
    returnTime: 'Sunday 8:00 AM In Sha Allah',
    coachType: 'VIP 2026 Coach',
    makkahHotel: 'Le Méridien Towers Makkah / Saja Makkah (24/7 private AC Haram shuttle)',
    madinahHotel: 'Madinah Markazia Hotel',
    startingPrice: 360,
    isHero: true,
    imageUrl: IMAGES.makkahHaram,
    secondaryImageUrl: IMAGES.makkahSuite,
    enabledMealIds: OFFICIAL_MEALS.map((m) => m.id),
    roomTiers: [
      {
        id: 'tier-couples',
        name: 'Couples double bed',
        capacityLabel: '2 Guests per room',
        bedCount: 2,
        pricePerPerson: 475,
      },
      {
        id: 'tier-triple',
        name: 'Triple bed room',
        capacityLabel: '3 Guests per room',
        bedCount: 3,
        pricePerPerson: 400,
      },
      {
        id: 'tier-standard',
        name: 'Standard sharing',
        capacityLabel: '4–6 Guests sharing',
        bedCount: 4,
        pricePerPerson: 360,
      },
    ],
  },
  {
    id: 'trip-dec-last',
    title: 'Dec Last Week',
    subtitle: 'Year-End Spiritual Retreat · Makkah & Madeenah Express',
    dateLabel: 'Thu 31 Dec 2026',
    departureTime: '03:00 PM',
    returnTime: 'Sunday 8:00 AM In Sha Allah',
    coachType: 'VIP 2026 Coach',
    makkahHotel: 'Saja Makkah (24/7 private AC Haram shuttle)',
    madinahHotel: 'Madinah Markazia Hotel',
    startingPrice: 235,
    imageUrl: IMAGES.madinahCourtyard,
    enabledMealIds: OFFICIAL_MEALS.map((m) => m.id),
    roomTiers: [
      {
        id: 'tier-couples-dec',
        name: 'Couples double bed',
        capacityLabel: '2 Guests per room',
        bedCount: 2,
        pricePerPerson: 345,
      },
      {
        id: 'tier-triple-dec',
        name: 'Triple bed room',
        capacityLabel: '3 Guests per room',
        bedCount: 3,
        pricePerPerson: 275,
      },
      {
        id: 'tier-standard-dec',
        name: 'Standard sharing',
        capacityLabel: '4–6 Guests sharing',
        bedCount: 4,
        pricePerPerson: 235,
      },
    ],
  },
  {
    id: 'trip-jan-7',
    title: 'January 1st Week (7th Jan)',
    subtitle: 'Winter Umrah & Madeenah Ziyarah · Cool Weather Departure',
    dateLabel: 'Thu 7 Jan 2027',
    departureTime: '03:00 PM',
    returnTime: 'Sunday 8:00 AM In Sha Allah',
    coachType: 'VIP 2026 Coach',
    makkahHotel: 'Saja Makkah (24/7 private AC Haram shuttle)',
    madinahHotel: 'Madinah Markazia Hotel',
    startingPrice: 235,
    imageUrl: IMAGES.vipCoach,
    enabledMealIds: OFFICIAL_MEALS.map((m) => m.id),
    roomTiers: [
      {
        id: 'tier-couples-jan',
        name: 'Couples double bed',
        capacityLabel: '2 Guests per room',
        bedCount: 2,
        pricePerPerson: 345,
      },
      {
        id: 'tier-triple-jan',
        name: 'Triple bed room',
        capacityLabel: '3 Guests per room',
        bedCount: 3,
        pricePerPerson: 275,
      },
      {
        id: 'tier-standard-jan',
        name: 'Standard sharing',
        capacityLabel: '4–6 Guests sharing',
        bedCount: 4,
        pricePerPerson: 235,
      },
    ],
  },
  {
    id: 'trip-ramadan',
    title: 'First Ashra Ramadan Early-Bird',
    subtitle: 'Blessed Ramadan Opening Nights · Priority Haram Shuttle & Suhoor/Iftar Support',
    dateLabel: 'Thu 18 Feb 2027',
    departureTime: '03:00 PM',
    returnTime: 'Sunday 8:00 AM In Sha Allah',
    coachType: 'VIP 2026 Coach',
    makkahHotel: 'Le Méridien Towers Makkah (24/7 private AC Haram shuttle)',
    madinahHotel: 'Madinah Markazia Hotel',
    startingPrice: 590,
    imageUrl: IMAGES.makkahSuite,
    enabledMealIds: OFFICIAL_MEALS.map((m) => m.id),
    roomTiers: [
      {
        id: 'tier-couples-ram',
        name: 'Couples double bed',
        capacityLabel: '2 Guests per room',
        bedCount: 2,
        pricePerPerson: 790,
      },
      {
        id: 'tier-triple-ram',
        name: 'Triple bed room',
        capacityLabel: '3 Guests per room',
        bedCount: 3,
        pricePerPerson: 660,
      },
      {
        id: 'tier-standard-ram',
        name: 'Standard sharing',
        capacityLabel: '4–6 Guests sharing',
        bedCount: 4,
        pricePerPerson: 590,
      },
    ],
  },
];

export const OFFICIAL_GUIDELINES: string[] = [
  'Arrive by Asr Adhan (03:00 PM) at Al Furqan Mosque, Ar Rabwah — bus arrives at 02:45 PM and departs strictly by 03:45 PM.',
  'DO NOT park personal vehicles in front of Al Furqan Masjid or neighboring residential homes; use the official designated parking pin.',
  'Carry original Iqama / National ID / Passport and digital Nusuk permit at all times for highway and Haram checkpoints.',
  'Men enter Ihram cleanly before the Miqat at Qarn al-Manazil (As-Sayl al-Kabir); two white unstitched sheets and open sandals.',
  'Keep your assigned coach seat and bus group together during rest stops, Miqat prayer, and Makkah/Madeenah transitions.',
  'Do not place personal luggage in the coach aisle; keep only a small daypack with medications, water, and Ihram essentials onboard.',
  'Maintain quiet dhikr, punctuality at Haram shuttle pick-up points, and respect the shared schedule for elderly pilgrims and families.',
  'Hotel check-in and room keys are coordinated by Abu Asma leads upon arrival — notify us in advance for late check-out or non-return.',
  'Inform the group Ameer immediately if anyone feels unwell, gets separated near the Haram gates, or needs urgent medical assistance.',
];

export const HEALTH_REMINDERS: string[] = [
  'Ministry of Hajj & Umrah Guidance: Carry surgical or N95 masks for crowded Tawaf, Sa’i, and Rawdah corridors, especially for elderly pilgrims.',
  'Stay hydrated with Zamzam or bottled water, carry personal hand sanitizer, and keep chronic prescription medications in your carry bag.',
  'Hot Beverage Flask Contribution: If bringing a tea or coffee flask for the coach, declare your selection during booking so items do not go to waste.',
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-abdullah',
    bookingRef: 'AA-24D-8104',
    tripId: 'trip-dec-24',
    familyHeadName: 'Brother Abdullah Al-Hakeem',
    mobile: '+966 50 712 4481',
    roomTierId: 'tier-couples',
    passengers: [
      { id: 'px-1', fullName: 'Abdullah Al-Hakeem', gender: 'Male', seatNumber: '01A' },
      { id: 'px-2', fullName: 'Fatima Al-Hakeem', gender: 'Female', seatNumber: '01B' },
    ],
    mealQuantities: {
      'fri-lunch-chicken': 2,
      'fri-dinner-roti': 2,
      'sat-bfast-ghee': 2,
      'sat-lunch-beef': 2,
      'sat-dinner-hoppers': 2,
    },
    flaskContribution: 'Milk Tea',
    specialRequest: 'Ground-floor or elevator-adjacent room preferred for parents.',
    seatChangeRequest: '',
    status: 'Confirmed',
    paymentSlipName: 'SNB-Transfer-8104.jpg',
    organiserReply: 'Confirmed. Room allocated near Tower B lifts, InshaAllah.',
    createdAt: '2026-12-10T09:15:00Z',
  },
  {
    id: 'bk-farhan',
    bookingRef: 'AA-24D-8119',
    tripId: 'trip-dec-24',
    familyHeadName: 'Farhan & Family',
    mobile: '+966 55 348 9210',
    roomTierId: 'tier-triple',
    passengers: [
      { id: 'px-3', fullName: 'Farhan Ibrahim', gender: 'Male', seatNumber: '04C' },
      { id: 'px-4', fullName: 'Sumaiya Farhan', gender: 'Female', seatNumber: '04D' },
      { id: 'px-5', fullName: 'Ibrahim Farhan', gender: 'Child', seatNumber: '05C' },
    ],
    mealQuantities: {
      'fri-lunch-beef': 3,
      'fri-dinner-hoppers': 3,
      'sat-bfast-idli': 2,
      'sat-bfast-masala': 1,
      'sat-lunch-beef': 3,
      'sat-dinner-roti': 3,
    },
    flaskContribution: 'Plain Tea',
    specialRequest: 'Keep me with br. Abdullah in the same bus',
    seatChangeRequest: 'I want front seat',
    status: 'Slip Uploaded',
    paymentSlipName: 'AlRajhi-Slip-8119.pdf',
    organiserReply: 'Payment slip received, checking front row availability.',
    createdAt: '2026-12-11T14:20:00Z',
  },
  {
    id: 'bk-rizwan',
    bookingRef: 'AA-24D-8132',
    tripId: 'trip-dec-24',
    familyHeadName: 'Rizwan Cassim',
    mobile: '+966 54 889 1024',
    roomTierId: 'tier-standard',
    passengers: [
      { id: 'px-6', fullName: 'Rizwan Cassim', gender: 'Male', seatNumber: '06A' },
      { id: 'px-7', fullName: 'Imran Cassim', gender: 'Male', seatNumber: '06B' },
    ],
    mealQuantities: {
      'fri-lunch-chicken': 1,
      'fri-lunch-beef': 1,
      'sat-bfast-masala': 2,
      'sat-lunch-beef': 2,
    },
    flaskContribution: 'Coffee',
    specialRequest: 'I have to travel with my brother and arrange a room with him',
    seatChangeRequest: '',
    status: 'Confirmed',
    createdAt: '2026-12-12T16:40:00Z',
  },
  {
    id: 'bk-sulaiman',
    bookingRef: 'AA-24D-8145',
    tripId: 'trip-dec-24',
    familyHeadName: 'Sulaiman & Mother',
    mobile: '+966 56 210 7734',
    roomTierId: 'tier-couples',
    passengers: [
      { id: 'px-8', fullName: 'Sulaiman Nazeer', gender: 'Male', seatNumber: '07C' },
      { id: 'px-9', fullName: 'Hafsa Nazeer', gender: 'Female', seatNumber: '07D' },
    ],
    mealQuantities: {
      'fri-dinner-roti': 2,
      'sat-bfast-idli': 2,
      'sat-dinner-hoppers': 2,
    },
    flaskContribution: 'None',
    specialRequest: 'Not returning to Riyadh — late check-out',
    seatChangeRequest: 'Move closer to middle door for elderly mother',
    status: 'Pending Payment',
    createdAt: '2026-12-13T11:05:00Z',
  },
];

export const INITIAL_SEAT_REQUESTS: SeatChangeRequestItem[] = [
  {
    id: 'sr-1',
    bookingId: 'bk-farhan',
    bookingRef: 'AA-24D-8119',
    pilgrimName: 'Farhan Ibrahim',
    currentSeats: ['04C', '04D', '05C'],
    note: 'I want front seat',
    status: 'Open',
    createdAt: '2026-12-11T14:25:00Z',
  },
  {
    id: 'sr-2',
    bookingId: 'bk-sulaiman',
    bookingRef: 'AA-24D-8145',
    pilgrimName: 'Sulaiman Nazeer',
    currentSeats: ['07C', '07D'],
    note: 'Move closer to middle door for elderly mother',
    status: 'Open',
    createdAt: '2026-12-13T11:10:00Z',
  },
];

export const INITIAL_HOTEL_REQUEST: HotelRequestState = {
  hotelName: 'Le Méridien Towers Makkah',
  hotelWhatsapp: '0504150373',
  requestDateLabel: 'Thursday 12/24',
  groupName: 'Makkah & Madeenah Royal Ziyarah (24th Dec)',
  lines: [
    { id: 'hl-1', quantity: 2, roomClass: 'Standard room', bedCapacity: 'Double' },
    { id: 'hl-2', quantity: 1, roomClass: 'Standard room', bedCapacity: 'Triple' },
    { id: 'hl-3', quantity: 1, roomClass: 'Standard room', bedCapacity: 'Quadruple' },
  ],
  customMessageOverride: null,
};

export const INITIAL_SETTINGS: AppSettings = {
  organiserName: 'Moulavi Mafhoom',
  organiserWhatsapp: '+966 50 415 0373',
  bankAccountName: 'مؤسسة ماسة الأعمال للتجارة',
  bankName: 'Saudi National Bank (SNB)',
  bankIban: 'SA0910000001400038716802',
  googleFormActionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfAbuAsmaSampleForm/formResponse',
  googleFormEntries: {
    familyName: 'entry.100001',
    mobile: 'entry.100002',
    tripTitle: 'entry.100003',
    passengers: 'entry.100004',
    seats: 'entry.100005',
    roomTier: 'entry.100006',
    meals: 'entry.100007',
    totalSar: 'entry.100008',
    specialRequest: 'entry.100009',
  },
  googleSheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vAbuAsmaSampleSheet/pub?output=csv',
  devPassword: '1973',
};

export const PRAYER_TIMETABLE = [
  {
    city: 'Makkah Al-Mukarramah',
    fajr: '05:38 AM',
    dhuhr: '12:18 PM',
    asr: '03:29 PM',
    maghrib: '05:49 PM',
    isha: '07:19 PM',
  },
  {
    city: 'Madinah Al-Munawwarah',
    fajr: '05:42 AM',
    dhuhr: '12:20 PM',
    asr: '03:27 PM',
    maghrib: '05:46 PM',
    isha: '07:16 PM',
  },
];

export const UMRAH_STEPS = [
  {
    step: 1,
    title: 'Intention & Ihram at Miqat (Qarn al-Manazil)',
    arabicTitle: 'الإحرام من ميقات قرن المنازل',
    summary:
      'Perform Ghusl, wear Ihram garments (two white unstitched cloths for men; modest regular attire for women), pray two rak’ahs if outside prohibited times, and make Niyyah: "Labbayk Allahumma Umrah".',
    duaArabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً — لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ',
    duaTranslit: 'Labbayk Allahumma Umrah · Labbayk Allahumma labbayk, labbayka la shareeka laka labbayk.',
  },
  {
    step: 2,
    title: 'Arrival at Masjid al-Haram & Entering with Right Foot',
    arabicTitle: 'دخول المسجد الحرام',
    summary:
      'Enter calmly with your right foot while reciting the Masjid entry dua. Lower your gaze, reflect in humility, and proceed toward the Mataf area upon sighting the Holy Kaaba.',
    duaArabic: 'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    duaTranslit: 'Bismillahi was-salatu was-salamu ala Rasulillah, Allahumma iftah li abwaba rahmatik.',
  },
  {
    step: 3,
    title: 'Tawaf (7 Anti-Clockwise Circuits Around the Kaaba)',
    arabicTitle: 'الطواف سبعة أشواط',
    summary:
      'Men uncover the right shoulder (Idtiba) during Tawaf only. Begin aligned with the Black Stone (Hajar al-Aswad), complete 7 circuits keeping the Kaaba on your left, and recite Rabbana atina fid-dunya hasanah between the Yemeni Corner and Black Stone.',
    duaArabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    duaTranslit: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.',
  },
  {
    step: 4,
    title: 'Two Rak’ahs Behind Maqam Ibrahim & Zamzam Water',
    arabicTitle: 'صلاة ركعتين خلف مقام إبراهيم وشرب ماء زمزم',
    summary:
      'Cover both shoulders after Tawaf. Pray two short rak’ahs behind Maqam Ibrahim (or anywhere in the Haram), reciting Surah Al-Kafirun and Surah Al-Ikhlas, then drink Zamzam water with sincere dua.',
    duaArabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    duaTranslit: 'Allahumma inni as’aluka ilman nafi’an wa rizqan wasi’an wa shifa’an min kulli da’.',
  },
  {
    step: 5,
    title: 'Sa’i Between Safa and Marwah (7 Laps)',
    arabicTitle: 'السعي بين الصفا والمروة',
    summary:
      'Ascend Safa facing the Qiblah, recite "Innas-Safa wal-Marwata min sha’a’irillah", and walk to Marwah (Lap 1), returning to Safa (Lap 2) until completing 7 laps ending at Marwah. Men jog lightly between the green lights.',
    duaArabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
    duaTranslit: 'Innas-Safa wal-Marwata min sha’a’irillah.',
  },
  {
    step: 6,
    title: 'Halq (Shaving) or Taqsir (Trimming Hair)',
    arabicTitle: 'الحلق أو التقصير',
    summary:
      'Men shave the entire head (preferred) or trim evenly across all sides. Women trim approximately a fingertip-length from the ends of their hair.',
    duaArabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
    duaTranslit: 'Alhamdulillahil-ladhi bi-ni’matihi tatimmus-salihat.',
  },
  {
    step: 7,
    title: 'Exit Ihram & Proceed to Madinah Ziyarah',
    arabicTitle: 'التحلل من الإحرام والتوجه للمدينة',
    summary:
      'Your Umrah is complete, TaqabbalAllahu minna wa minkum. Change into clean clothes, rest at the hotel, and prepare for our peaceful coach journey and Masjid an-Nabawi Ziyarah.',
    duaArabic: 'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ صَالِحَ الْأَعْمَالِ',
    duaTranslit: 'TaqabbalAllahu minna wa minkum salihal-a’mal.',
  },
];

export const TAWAF_LAP_DUAS = [
  'Lap 1 · Bismillahi Allahu Akbar. O Allah, grant us sincerity in intention and accept our Umrah.',
  'Lap 2 · O Allah, forgive our parents, families, and grant Barakah in our Riyadh homes.',
  'Lap 3 · O Allah, protect us from anxiety, debt, and sickness, and grant us tranquility.',
  'Lap 4 · Ya Hayyu Ya Qayyum, rectify all our affairs and do not leave us to ourselves for a blink.',
  'Lap 5 · O Allah, grant us righteous children, beneficial knowledge, and steadfastness on Salah.',
  'Lap 6 · O Allah, unite the Ummah, heal the sick, and accept the prayers of our Abu Asma companions.',
  'Lap 7 · Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.',
];

export const IHRAM_PROHIBITED = [
  'Wearing stitched/tailored garments for men (shirts, trousers, underwear, closed shoes covering ankles).',
  'Covering the head or face for men; wearing niqab or gloves for women (women may drape veil lightly without tying).',
  'Applying perfume, scented soaps, or scented lotions after entering Ihram.',
  'Cutting nails or removing hair from any part of the body.',
  'Hunting land animals, uprooting Haram plants, marital intimacy, arguing, or foul speech.',
];

export const IHRAM_ALLOWED = [
  'Bathing or taking a shower with unscented soap without rubbing hair forcefully.',
  'Wearing eyeglasses, wristwatch, money belt, Ihram belt, and open-toed sandals.',
  'Using an umbrella or shade, and changing Ihram sheets if they become soiled.',
  'Wearing surgical/medical masks (without scent) for health protection.',
  'Using unscented Vaseline or plain moisturizing balm for chafing.',
];

export const DEFAULT_PACKING_ITEMS = [
  { id: 'pk-1', label: 'Original Iqama / Passport & Printed Nusuk Permit', checked: true },
  { id: 'pk-2', label: '2 Sets of Ihram Towels + Safety Pin / Money Ihram Belt', checked: false },
  { id: 'pk-3', label: 'Comfortable Open Sandals + Drawstring Shoe Bag', checked: false },
  { id: 'pk-4', label: 'Unscented Soap, Lip Balm & Fragrance-Free Vaseline', checked: false },
  { id: 'pk-5', label: 'Travel Kettle / Beverage Flask, Dry Masala & Home Snacks', checked: false },
  { id: 'pk-6', label: 'Ladies Abayas, Breathable Hijabs, Non-Slip Socks & Small Prayer Mat', checked: false },
  { id: 'pk-7', label: 'Power Bank, Saudi Type-G Adapter, Surgical Masks & Medications', checked: false },
];

export const GUIDE_FAQS = [
  {
    q: 'What if I miss the 03:00 PM reporting time at Al Furqan Mosque?',
    a: 'The coach arrives at 02:45 PM and departs strictly by 03:45 PM so we reach Miqat on schedule. Call Moulavi Mafhoom (+966 50 415 0373) immediately if you are delayed.',
  },
  {
    q: 'Can I park my car near Al Furqan Mosque for the weekend?',
    a: 'Do NOT park in front of the Masjid or neighbouring residential villas. Always use the Official Parking Pin provided on the Journeys screen.',
  },
  {
    q: 'How does the 24/7 Haram shuttle work from Le Méridien Towers / Saja Makkah?',
    a: 'Dedicated air-conditioned coaches run continuously every 10–15 minutes straight to the Haram tunnel / courtyard drop-off.',
  },
  {
    q: 'Can I edit my meals or request a seat change after booking?',
    a: 'Yes! Open the "My Tickets" tab anytime to modify your family meal add-ons, update your mobile number, add roommate notes, or request a seat change.',
  },
];
