import type { QuizQuestion } from '../types/app';

export const UMRAH_QUIZ_QUESTIONS: QuizQuestion[] = [
  // PART A: MADINAH AL-MUNAWWARAH HISTORY & VIRTUES (1–16)
  {
    id: 'q1',
    number: 1,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'What was the ancient pre-Islamic name of Madinah Al-Munawwarah before the Hijrah?',
      ta: 'ஹிஜ்ரத்திற்கு முன் மதீனா அல்-முனவ்வராவின் பழைய பெயர் என்ன?',
      si: 'හිජ්රත් ගමනට පෙර මදීනා අල්-මුනව්වරා නගරයේ පැරණි නාමය කුමක්ද?',
    },
    options: {
      en: ['Yathrib', 'Ta’if', 'Khaybar', 'Tabuk'],
      ta: ['யத்ரிப்', 'தாயிஃப்', 'கைபர்', 'தபூக்'],
      si: ['යස්රිබ්', 'තායිෆ්', 'ඛයිබර්', 'තබූක්'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Before the Prophet (PBUH) migrated, the city was called Yathrib; Allah named it Taybah / Al-Madinah.',
      ta: 'நபி (ஸல்) அவர்கள் ஹிஜ்ரத் செய்வதற்கு முன் அது யத்ரிப் என அழைக்கப்பட்டது.',
      si: 'නබි (සල්) තුමාණන් හිජ්රත් කිරීමට පෙර මෙම නගරය යස්රිබ් ලෙස හැඳින්විණි.',
    },
  },
  {
    id: 'q2',
    number: 2,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'According to Sahih al-Bukhari, how many times greater is the reward of one prayer in Masjid an-Nabawi compared to other mosques (except Masjid al-Haram)?',
      ta: 'ஸஹீஹ் அல்-புகாரி அடிப்படையில், மஸ்ஜிதுன் நபவியில் தொழும் ஒரு தொழுகை மற்ற பள்ளிவாசல்களை விட எத்தனை மடங்கு சிறந்தது?',
      si: 'සහීහ් අල්-බුහාරි අනුව මස්ජිදුන් නබවි හි එක් සලාතයක් වෙනත් මස්ජිදයන්ට වඩා කී ගුණයකින් උතුම්ද?',
    },
    options: {
      en: ['100 times', '500 times', '1,000 times', '100,000 times'],
      ta: ['100 மடங்கு', '500 மடங்கு', '1,000 மடங்கு', '100,000 மடங்கு'],
      si: ['100 ගුණයක්', '500 ගුණයක්', '1,000 ගුණයක්', '100,000 ගුණයක්'],
    },
    correctIndex: 2,
    explanation: {
      en: 'The Prophet (PBUH) said: "One prayer in this mosque of mine is better than 1,000 prayers elsewhere, except Masjid al-Haram" (Sahih al-Bukhari 1190).',
      ta: 'எனது இந்தப் பள்ளியில் தொழும் ஒரு தொழுகை, மஸ்ஜிதுல் ஹராமைத் தவிர மற்ற பள்ளிகளில் தொழும் 1,000 தொழுகைகளை விடச் சிறந்தது (புகாரி 1190).',
      si: 'මස්ජිදුල් හරාම් හැර අනෙක් මස්ජිදවල සලාත් 1,000 කට වඩා මගේ මේ මස්ජිදයේ එක් සලාතයක් උතුම්ය (බුහාරි 1190).',
    },
  },
  {
    id: 'q3',
    number: 3,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Which area inside Masjid an-Nabawi did the Prophet (PBUH) describe as "a garden from the gardens of Paradise"?',
      ta: 'மஸ்ஜிதுன் நபவிக்குள் எந்தப் பகுதியை நபி (ஸல்) அவர்கள் "சுவனப் பூங்காக்களில் ஒரு பூங்கா" எனக் கூறினார்கள்?',
      si: 'මස්ජිදුන් නබවි තුළ "ස්වර්ග උයන් අතුරින් උයනක්" ලෙස නබි (සල්) තුමාණන් හැඳින්වූ ප්‍රදේශය කුමක්ද?',
    },
    options: {
      en: ['Al-Suffah', 'Ar-Rawdah ash-Sharifah', 'Bab al-Baqi', 'Mount Sela'],
      ta: ['அஸ்-ஸுஃப்பா', 'அர்-ரவ்ழா அஷ்-ஷரீஃபா', 'பாப் அல்-பகீ', 'ஸல்உ மலை'],
      si: ['අස්-සුෆ්ෆා', 'අර්-රව්දා අෂ්-ෂරීෆා', 'බාබ් අල්-බකී', 'සලා කන්ද'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Between the Prophet’s house and his Minbar lies Ar-Rawdah: "Between my house and my pulpit is a garden from the gardens of Paradise" (Sahih al-Bukhari 1196).',
      ta: 'எனது வீட்டிற்கும் எனது மிம்பருக்கும் இடைப்பட்ட பகுதி சுவனப் பூங்காக்களில் ஒரு பூங்காவாகும் (புகாரி 1196).',
      si: 'මගේ නිවසත් මගේ මින්බරයත් අතර ප්‍රදේශය ස්වර්ග උයන් අතුරින් උයනකි (බුහාරි 1196).',
    },
  },
  {
    id: 'q4',
    number: 4,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Which mosque in Madinah was the very first mosque built in Islam, founded upon Taqwa?',
      ta: 'இஸ்லாத்தில் தக்வாவின் அடிப்படையில் முதன்முதலில் கட்டப்பட்ட மதீனா பள்ளிவாசல் எது?',
      si: 'තක්වා මත පදනම්ව ඉස්ලාමයේ පළමුවෙන්ම ඉදිකරන ලද මදීනාවේ මස්ජිදය කුමක්ද?',
    },
    options: {
      en: ['Masjid al-Qiblatayn', 'Masjid Quba', 'Masjid al-Ghamamah', 'Masjid al-Jinn'],
      ta: ['மஸ்ஜித் அல்-கிப்லதைன்', 'மஸ்ஜித் குபா', 'மஸ்ஜித் அல்-கமாமா', 'மஸ்ஜித் அல்-ஜின்'],
      si: ['මස්ජිද් අල්-කිබ්ලතයින්', 'මස්ජිද් කුබා', 'මස්ජිද් අල්-ගමාමා', 'මස්ජිද් අල්-ජින්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Performing Wudu at home/hotel and praying two rak’ahs in Masjid Quba equals the reward of an Umrah (Sunan Ibn Majah 1412, Sahih).',
      ta: 'வீட்டிலிருந்து உளூ செய்து மஸ்ஜித் குபாவில் 2 ரக்அத் தொழுதால் ஓர் உம்ராவின் நன்மை கிடைக்கும்.',
      si: 'නිවසින් වුදූ කර මස්ජිද් කුබා හි රකඅත් 2 ක් සලාත් කිරීමෙන් උම්රාවක කුසල ලැබේ.',
    },
  },
  {
    id: 'q5',
    number: 5,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Whose home in Madinah did the Prophet’s camel Al-Qaswa kneel beside when arriving on Hijrah?',
      ta: 'ஹிஜ்ரத்தின் போது மதீனாவில் நபி (ஸல்) அவர்களின் ஒட்டகம் "அல்-கஸ்வா" யாருடைய வீட்டின் முன் மண்டியிட்டது?',
      si: 'හිජ්රත් ගමනේදී නබි (සල්) තුමාණන්ගේ ඔටුවා "අල්-කස්වා" කාගේ නිවස අසල දණ ගැසුවේද?',
    },
    options: {
      en: ['Abu Ayyub al-Ansari (RA)', 'Sa’d ibn Mu’adh (RA)', 'Uthman ibn Affan (RA)', 'Bilal ibn Rabah (RA)'],
      ta: ['அபூ அய்யூப் அல்-அன்சாரி (ரலி)', 'ஸஃத் இப்னு முஆத் (ரலி)', 'உஸ்மான் இப்னு அஃப்பான் (ரலி)', 'பிலால் இப்னு ரபாஹ் (ரலி)'],
      si: ['අබූ අයියූබ් අල්-අන්සාරි (රලි)', 'සඅද් ඉබ්නු මුආද් (රලි)', 'උස්මාන් ඉබ්නු අෆ්ෆාන් (රලි)', 'බිලාල් ඉබ්නු රබාහ් (රලි)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'The Prophet (PBUH) stayed at the home of Abu Ayyub al-Ansari (RA) while Masjid an-Nabawi was being built.',
      ta: 'மஸ்ஜிதுன் நபவி கட்டப்படும் வரை நபி (ஸல்) அவர்கள் அபூ அய்யூப் அல்-அன்சாரி (ரலி) அவர்களின் வீட்டில் தங்கினார்கள்.',
      si: 'මස්ජිදුන් නබවි ඉදිවන තෙක් නබි (සල්) තුමාණන් අබූ අයියූබ් අල්-අන්සාරි (රලි) තුමාගේ නිවසේ නැවතී සිටියහ.',
    },
  },
  {
    id: 'q6',
    number: 6,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Which Madinah mountain did the Prophet (PBUH) say: "It is a mountain that loves us and we love it"?',
      ta: '"அது நம்மை நேசிக்கிறது, நாமும் அதை நேசிக்கிறோம்" என்று நபி (ஸல்) அவர்கள் எந்த மலையைப் பற்றிக் கூறினார்கள்?',
      si: '"එය අපට ආදරය කරන අතර අපිත් එයට ආදරය කරමු" යනුවෙන් නබි (සල්) තුමාණන් පැවසුවේ කුමන කන්ද ගැනද?',
    },
    options: {
      en: ['Jabal Thawr', 'Mount Uhud', 'Jabal al-Nour', 'Jabal ar-Rahmah'],
      ta: ['ஜபல் தவ்ர்', 'உஹது மலை', 'ஜபல் அன்-நூர்', 'ஜபல் அர்-ரஹ்மா'],
      si: ['ජබල් තව්ර්', 'උහුද් කන්ද', 'ජබල් අන්-නූර්', 'ජබල් අර්-රහ්මා'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Mount Uhud stands north of Madinah; the Prophet (PBUH) expressed love for it (Sahih al-Bukhari 4422).',
      ta: 'உஹது மலை மதீனாவின் வடக்கே உள்ளது; நபி (ஸல்) அவர்கள் அதன் மீது அன்பு கொண்டிருந்தார்கள் (புகாரி 4422).',
      si: 'මදීනාවේ උතුරින් පිහිටි උහුද් කන්ද ගැන නබි (සල්) තුමාණන් මෙසේ ප්‍රකාශ කළහ (බුහාරි 4422).',
    },
  },
  {
    id: 'q7',
    number: 7,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Who was martyred at the Battle of Uhud and given the title Sayyidush-Shuhada (Master of the Martyrs)?',
      ta: 'உஹதுப் போரில் ஷஹீதாகி "ஸையிதுஷ் ஷுஹதா" (தியாகிிகளின் தலைவர்) எனப் பெயர் பெற்றவர் யார்?',
      si: 'උහුද් සටනේදී ෂහීද් වී "සයියිදුෂ් ෂුහදා" යන ගෞරව නාමය ලැබුවේ කවුද?',
    },
    options: {
      en: ['Hamzah ibn Abd al-Muttalib (RA)', 'Ja’far ibn Abi Talib (RA)', 'Khalid ibn al-Walid (RA)', 'Zayd ibn Harithah (RA)'],
      ta: ['ஹம்ஸா இப்னு அப்துல் முத்தலிப் (ரலி)', 'ஜஃபர் இப்னு அபீ தாலிப் (ரலி)', 'காலித் இப்னு அல்-வலீத் (ரலி)', 'ஸைத் இப்னு ஹாரிஸா (ரலி)'],
      si: ['හම්සා ඉබ්නු අබ්දුල් මුත්තලිබ් (රලි)', 'ජඅෆර් ඉබ්නු අබී තාලිබ් (රලි)', 'ඛාලිද් ඉබ්නු අල්-වලීද් (රලි)', 'සයිද් ඉබ්නු හාරිසා (රලි)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'The Prophet’s beloved uncle Hamzah (RA) and Mus’ab ibn Umayr (RA) are buried at the Uhud Martyrs Cemetery.',
      ta: 'நபி (ஸல்) அவர்களின் சிறிய தந்தை ஹம்ஸா (ரலி) உஹது தியாகிகளின் மையவாடியில் அடக்கம் செய்யப்பட்டுள்ளார்.',
      si: 'නබි (සල්) තුමාණන්ගේ බාප්පා වන හම්සා (රලි) තුමාණන් උහුද් ෂුහදා සුසාන භූමියේ මිහිදන් කර ඇත.',
    },
  },
  {
    id: 'q8',
    number: 8,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Why is Masjid al-Qiblatayn in Madinah named "The Mosque of the Two Qiblahs"?',
      ta: 'மதீனாவில் உள்ள "மஸ்ஜித் அல்-கிப்லதைன்" (இரு கிப்லாக்களின் பள்ளி) ஏன் அவ்வாறு அழைக்கப்படுகிறது?',
      si: 'මදීනාවේ මස්ජිද් අල්-කිබ්ලතයින් "කිබ්ලා දෙකේ මස්ජිදය" ලෙස නම් කිරීමට හේතුව කුමක්ද?',
    },
    options: {
      en: [
        'It has two tall minarets facing Makkah',
        'During prayer, the Qiblah changed from Al-Aqsa to the Kaaba in Makkah',
        'Two tribes prayed there separately',
        'It was built before Masjid Quba',
      ],
      ta: [
        'மக்காவை நோக்கிய இரண்டு மினாராக்கள் இருப்பதால்',
        'தொழுகையின் போது கிப்லா அல்-அக்ஸாவிலிருந்து மக்காவின் கஃபாவை நோக்கி மாற்றப்பட்டதால்',
        'இரு கோத்திரங்கள் தனித்தனியாகத் தொழுததால்',
        'மஸ்ஜித் குபாவிற்கு முன் கட்டப்பட்டதால்',
      ],
      si: [
        'මක්කමට මුහුණලා මිනාරා දෙකක් ඇති බැවින්',
        'සලාතය අතරතුර කිබ්ලාව අල්-අක්සා සිට මක්කම කඅබාව දෙසට වෙනස් වූ බැවින්',
        'ගෝත්‍ර දෙකක් වෙනම සලාත් කළ බැවින්',
        'මස්ජිද් කුබාට පෙර ඉදිකළ බැවින්',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'Allah revealed Surah Al-Baqarah 2:144 commanding the believers to turn their faces toward Al-Masjid al-Haram.',
      ta: 'சூரா அல்-பகரா 2:144 இறங்கியதும் தொழுகையிலேயே கஃபாவை நோக்கித் திரும்பினார்கள்.',
      si: 'සූරා අල්-බකරා 2:144 පහළ වීමෙන් පසු මුස්ලිම්වරුන් කඅබාව දෙසට හැරුණි.',
    },
  },
  {
    id: 'q9',
    number: 9,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Which famous cemetery lies immediately east of Masjid an-Nabawi where Uthman (RA) and thousands of Sahabah rest?',
      ta: 'மஸ்ஜிதுன் நபவியின் கிழக்கே உஸ்மான் (ரலி) மற்றும் பல்லாயிரக்கணக்கான ஸஹாபாக்கள் அடக்கம் செய்யப்பட்டுள்ள இடம் எது?',
      si: 'මස්ජිදුන් නබවි නැගෙනහිර පසින් උස්මාන් (රලි) සහ සහාබාවරුන් දහස් ගණනක් මිහිදන් කර ඇති සුසාන භූමිය කුමක්ද?',
    },
    options: {
      en: ['Jannat al-Mu’alla', 'Jannat al-Baqi (Baqi al-Gharqad)', 'Uhud Cemetery', 'Wadi al-Aqiq'],
      ta: ['ஜன்னத்துல் முஅல்லா', 'ஜன்னத்துல் பகீ (பகீ அல்-கர்கத்)', 'உஹது மையவாடி', 'வாதி அல்-அகீக்'],
      si: ['ජන්නතුල් මුඅල්ලා', 'ජන්නතුල් බකී (බකී අල්-ගර්කද්)', 'උහුද් සුසාන භූමිය', 'වාදි අල්-අකීක්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Jannat al-Baqi lies directly east of Masjid an-Nabawi; visitors give the Sunnah Salam from outside or during open hours.',
      ta: 'ஜன்னத்துல் பகீ மஸ்ஜிதுன் நபவியின் கிழக்குப் பகுதியில் அமைந்துள்ளது.',
      si: 'ජන්නතුල් බකී මස්ජිදුන් නබවි හි නැගෙනහිර පැත්තේ පිහිටා ඇත.',
    },
  },
  {
    id: 'q10',
    number: 10,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'In the authentic Hadith, eating 7 of which Madinah dates in the morning protects against poison and magic that day?',
      ta: 'ஸஹீஹ் ஹதீஸின்படி, காலையில் 7 மதீனா பேரீச்சம்பழம் உண்பது அன்று விஷம் மற்றும் சூனியத்திலிருந்து பாதுகாக்கும் — அது எது?',
      si: 'සහීහ් හදීසයට අනුව උදෑසන මදීනාවේ කුමන රටඉඳි 7ක් ආහාරයට ගැනීමෙන් එදින විෂ හා හූනියම් වලින් ආරක්ෂාව ලැබේද?',
    },
    options: {
      en: ['Sukkari', 'Ajwa', 'Safawi', 'Medjool'],
      ta: ['ஸுக்கரி', 'அஜ்வா', 'ஸஃபாவி', 'மெட்ஜூல்'],
      si: ['සුක්කරි', 'අජ්වා', 'සෆාවි', 'මෙඩ්ජූල්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Sahih al-Bukhari 5445: "Whoever eats seven Ajwa dates in the morning will not be harmed by poison or magic that day."',
      ta: 'யார் காலையில் ஏழு அஜ்வா பேரீச்சம்பழங்களைச் சாப்பிடுகிறார்களோ அவர்களுக்கு அன்று விஷமோ சூனியமோ தீங்கு செய்யாது (புகாரி 5445).',
      si: 'උදෑසන අජ්වා රටඉඳි 7ක් ආහාරයට ගන්නා අයට එදින විෂ හෝ මායාව හානි නොකරයි (බුහාරි 5445).',
    },
  },
  {
    id: 'q11',
    number: 11,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Which two noble Companions are buried directly beside Prophet Muhammad (PBUH) inside the Chamber of Aishah (RA)?',
      ta: 'ஆயிஷா (ரலி) அவர்களின் அறையில் நபி (ஸல்) அவர்களுக்கு அருகில் அடக்கம் செய்யப்பட்டுள்ள இரு நபித்தோழர்கள் யார்?',
      si: 'ආඉෂා (රලි) තුමියගේ කුටියේ නබි (සල්) තුමාණන් අසලින්ම මිහිදන් කර ඇති සහාබාවරුන් දෙදෙනා කවුද?',
    },
    options: {
      en: [
        'Uthman (RA) and Ali (RA)',
        'Abu Bakr as-Siddiq (RA) and Umar ibn al-Khattab (RA)',
        'Hamzah (RA) and Abbas (RA)',
        'Talhah (RA) and Zubayr (RA)',
      ],
      ta: [
        'உஸ்மான் (ரலி) மற்றும் அலி (ரலி)',
        'அபூபக்கர் அஸ்-சித்தீக் (ரலி) மற்றும் உமர் இப்னுல் கத்தாப் (ரலி)',
        'ஹம்ஸா (ரலி) மற்றும் அப்பாஸ் (ரலி)',
        'தல்ஹா (ரலி) மற்றும் ஜுபைர் (ரலி)',
      ],
      si: [
        'උස්මාන් (රලි) සහ අලි (රලි)',
        'අබූ බක්ර් අස්-සිද්දීක් (රලි) සහ උමර් ඉබ්නුල් ඛත්තාබ් (රලි)',
        'හම්සා (රලි) සහ අබ්බාස් (රලි)',
        'තල්හා (රලි) සහ සුබයිර් (රලි)',
      ],
    },
    correctIndex: 1,
    explanation: {
      en: 'When giving Salam near the Noble Chamber, we greet the Prophet (PBUH), then Abu Bakr (RA), then Umar (RA).',
      ta: 'ரவ்ழா அருகே ஸலாம் கூறும்போது நபி (ஸல்), அபூபக்கர் (ரலி), உமர் (ரலி) ஆகியோருக்கு ஸலாம் கூறுவோம்.',
      si: 'නබි (සල්) තුමාණන්ට, අබූ බක්ර් (රලි) තුමාට සහ උමර් (රලි) තුමාට සලාම් පුද කරනු ලැබේ.',
    },
  },
  {
    id: 'q12',
    number: 12,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Which Sahabi suggested digging a defensive trench (Khandaq) around Madinah in 5 AH?',
      ta: 'ஹிஜ்ரி 5-ல் மதீனாவைச் சுற்றி அகழ் (கந்தக்) தோண்டும் யோசனையை வழங்கிய ஸஹாபி யார்?',
      si: 'හිජ්රි 5 දී මදීනාව වටා අගලක් (ඛන්දක්) කැපීමට යෝජනා කළ සහාබිවරයා කවුද?',
    },
    options: {
      en: ['Salman al-Farisi (RA)', 'Ammar ibn Yasir (RA)', 'Hudhayfah ibn al-Yaman (RA)', 'Anas ibn Malik (RA)'],
      ta: ['ஸல்மான் அல்-ஃபார்ஸி (ரலி)', 'அம்மார் இப்னு யாசிர் (ரலி)', 'ஹுதைஃபா இப்னுல் யமான் (ரலி)', 'அனஸ் இப்னு மாலிக் (ரலி)'],
      si: ['සල්මාන් අල්-ෆාරිසි (රලි)', 'අම්මාර් ඉබ්නු යාසිර් (රලි)', 'හුදයිෆා ඉබ්නුල් යමාන් (රලි)', 'අනස් ඉබ්නු මාලික් (රලි)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Salman al-Farisi (RA) proposed the trench strategy; The Seven Mosques area marks the northern defence line.',
      ta: 'ஸல்மான் அல்-ஃபார்ஸி (ரலி) அவர்களின் யோசனையின்படி மதீனாவின் வடக்கு எல்லையில் அகழ் தோண்டப்பட்டது.',
      si: 'සල්මාන් අල්-ෆාරිසි (රලි) තුමාගේ උපදෙස් මත මදීනාවේ උතුරු මායිමේ අගල කැපුණි.',
    },
  },
  {
    id: 'q13',
    number: 13,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'What is the Miqat for pilgrims departing Madinah towards Makkah for Umrah?',
      ta: 'மதீனாவிலிருந்து உம்ராவிற்காக மக்கா செல்பவர்களின் மீக்காத் எது?',
      si: 'මදීනාවේ සිට උම්රා සඳහා මක්කමට යන වන්දනාකරුවන්ගේ මීකාතය කුමක්ද?',
    },
    options: {
      en: ['Qarn al-Manazil', 'Dhul-Hulayfah (Abyar Ali)', 'Al-Juhfah', 'Yalamlam'],
      ta: ['கர்னுல் மனாஸில்', 'துல்-ஹுலைஃபா (அப்யார் அலி)', 'அல்-ஜுஹ்ஃபா', 'யலம்லம்'],
      si: ['කර්නුල් මනාසිල්', 'දුල්-හුලයිෆා (අබ්යාර් අලි)', 'අල්-ජුහ්ෆා', 'යලම්ලම්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Riyadh travellers use Qarn al-Manazil, whereas pilgrims travelling from Madinah enter Ihram at Dhul-Hulayfah (Abyar Ali).',
      ta: 'ரியாத்திலிருந்து செல்பவர்களுக்கு கர்னுல் மனாஸில்; மதீனாவிலிருந்து மக்கா செல்பவர்களுக்கு துல்-ஹுலைஃபா (அப்யார் அலி) மீக்காத்தாகும்.',
      si: 'රියාද් සිට යන අයට කර්නුල් මනාසිල් වන අතර මදීනාවේ සිට මක්කමට යන අයට දුල්-හුලයිෆා මීකාතය වේ.',
    },
  },
  {
    id: 'q14',
    number: 14,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'Before the wooden Minbar was built, what did the Prophet (PBUH) lean against while delivering the Khutbah (which wept when left)?',
      ta: 'மரத்தாலான மிம்பர் அமைக்கப்படுவதற்கு முன் நபி (ஸல்) அவர்கள் எதன் மீது சாய்ந்து குத்பா நிகழ்த்தினார்கள்?',
      si: 'ලී මින්බරය සෑදීමට පෙර නබි (සල්) තුමාණන් දේශනා පැවැත්වීමේදී හේත්තු වූයේ කුමකටද?',
    },
    options: {
      en: ['A stone pillar', 'A date-palm tree trunk', 'A mud wall', 'A wooden staff'],
      ta: ['கல் தூண்', 'ஒரு பேரீச்சை மரத்தின் அடிமரம்', 'மண் சுவர்', 'மரக் கோல்'],
      si: ['ගල් කණුවක්', 'රටඉඳි ගසක කඳක්', 'මැටි බිත්තියක්', 'ලී දණ්ඩක්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Sahih al-Bukhari 3584 records that the palm trunk wept loudly until the Prophet (PBUH) placed his blessed hand upon it.',
      ta: 'பேரீச்சை மரத் தூண் விம்மியழுதபோது நபி (ஸல்) அவர்கள் அதன் மீது கை வைத்து ஆறுதல்படுத்தினார்கள் (புகாரி 3584).',
      si: 'එම රටඉඳි කඳ හැඬූ අතර නබි (සල්) තුමාණන් එය මත අත තබා සැනසූ බව බුහාරි 3584 හි සඳහන් වේ.',
    },
  },
  {
    id: 'q15',
    number: 15,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'How does the Prophet’s sanctuary declaration protect Madinah just as Makkah was declared sacred by Ibrahim (AS)?',
      ta: 'மக்காவை இப்ராஹீம் (அலை) புனிதமாக்கியது போல், மதீனாவை நபி (ஸல்) எதற்கு இடையில் புனித எல்லை (ஹரம்) ஆக்கினார்கள்?',
      si: 'ඉබ්‍රාහීම් (අලෛ) තුමාණන් මක්කම පූජනීය කළා සේ, නබි (සල්) තුමාණන් මදීනාව පූජනීය කලාපයක් ලෙස ප්‍රකාශ කළේ කෙසේද?',
    },
    options: {
      en: [
        'Between its two volcanic lava tracts (Harratayn / Mountains Ayr & Thawr)',
        'Only inside the mosque courtyard',
        'Between Quba and Uhud only',
        'Only during Ramadan',
      ],
      ta: [
        'மதீனாவின் இரு எரிமலைப் பாறைப் பகுதிகளுக்கு (ஐர் & தவ்ர் மலைகளுக்கு) இடையே',
        'பள்ளிவாசல் முற்றத்தில் மட்டும்',
        'குபா மற்றும் உஹதுக்கு இடையே மட்டும்',
        'ரமளானில் மட்டும்',
      ],
      si: [
        'එහි ගිනිකඳු පාෂාණ කලාප දෙක (අයිර් සහ තව්ර් කඳු) අතර ප්‍රදේශයයි',
        'මස්ජිද් මළුව තුළ පමණි',
        'කුබා සහ උහුද් අතර පමණි',
        'රමදාන් මාසයේ පමණි',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Sahih Muslim 1365: Hunting wild animals and cutting natural trees within Madinah’s Haram boundaries is prohibited.',
      ta: 'மதீனா ஹரம் எல்லைக்குள் வேட்டையாடுவதும் மரங்களை வெட்டுவதும் தடுக்கப்பட்டுள்ளது (முஸ்லிம் 1365).',
      si: 'මදීනා හරම් සීමාව තුළ සතුන් දඩයම් කිරීම හා ගස් කැපීම තහනම්ය (මුස්ලිම් 1365).',
    },
  },
  {
    id: 'q16',
    number: 16,
    category: 'Madinah Al-Munawwarah',
    question: {
      en: 'What is the Sunnah etiquette regarding visiting Madinah and entering the Rawdah?',
      ta: 'மதீனா வருகை மற்றும் ரவ்ழா செல்வதற்கான சுன்னாவான ஒழுங்கு என்ன?',
      si: 'මදීනාවට පැමිණීමේ සහ රව්දා වෙත යාමේ සුන්නාහ් විනය කුමක්ද?',
    },
    options: {
      en: [
        'Lower your voice, send abundant Salawat, offer calm Salam, and book your Nusuk slot',
        'Push through crowds and shout loudly',
        'Rub walls and fences for blessings',
        'Face the grave instead of Qiblah while making Dua for yourself',
      ],
      ta: [
        'குரலைத் தாழ்த்தி, ஸலவாத் அதிகப்படுத்தி, அமைதியாக ஸலாம் கூறி, நுசுக் அனுமதியுடன் செல்வது',
        'கூட்டத்தைத் தள்ளி சத்தமிடுவது',
        'சுவர்கள் மற்றும் கம்பிகளைத் தடவுவது',
        'துஆ செய்யும் போது கிப்லாவை விட்டு கப்ரை நோக்கி நிற்பது',
      ],
      si: [
        'හඬ පහත් කර, සලවාත් වැඩි කර, නිහඬව සලාම් කියා නුසුක් අවසරයෙන් පිවිසීම',
        'සෙනඟ තල්ලු කර ශබ්ද නැගීම',
        'බිත්ති හා වැටවල් අතගෑම',
        'දුවා කරන විට කිබ්ලාව හැර වෙනත් දෙසකට හැරීම',
      ],
    },
    correctIndex: 0,
    explanation: {
      en: 'Allah commands lowering voices near the Messenger (Surah Al-Hujurat 49:2); face Qiblah when making personal Dua (IslamQA.info).',
      ta: 'சூரா அல்-ஹுஜுராத் 49:2-ன் படி குரலைத் தாழ்த்துவதும், தனிப்பட்ட துஆவின் போது கிப்லாவை முன்னோக்குவதும் சுன்னாவாகும்.',
      si: 'සූරා අල්-හුජුරාත් 49:2 අනුව හඬ පහත් කිරීම සහ දුවා කරන විට කිබ්ලාව දෙසට හැරීම සුන්නාවයි.',
    },
  },

  // PART B: QUR'AN, PROPHETS & ISLAMIC HISTORY (17–32)
  {
    id: 'q17',
    number: 17,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah contains the very first verses revealed to Prophet Muhammad (PBUH) in Cave Hira?',
      ta: 'ஹிரா குகையில் நபி (ஸல்) அவர்களுக்கு முதன்முதலில் அருளப்பட்ட வசனங்கள் எந்த சூராவில் உள்ளன?',
      si: 'හිරා ගුහාවේදී නබි (සල්) තුමාණන්ට පළමුවෙන්ම පහළ වූ වැකි අඩංගු සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Al-Fatihah', 'Surah Al-Alaq (96:1–5)', 'Surah Al-Muddaththir', 'Surah Al-Ikhlas'],
      ta: ['சூரா அல்-ஃபாத்திஹா', 'சூரா அல்-அலக் (96:1–5)', 'சூரா அல்-முத்தஸ்ஸிர்', 'சூரா அல்-இக்லாஸ்'],
      si: ['සූරා අල්-ෆාතිහා', 'සූරා අල්-අලක් (96:1–5)', 'සූරා අල්-මුද්දස්සිර්', 'සූරා අල්-ඉඛ්ලාස්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Jibreel (AS) came in Cave Hira on Jabal al-Nour with "Iqra bismi Rabbikalladhi khalaq" (Sahih al-Bukhari 3).',
      ta: 'ஜிப்ரீல் (அலை) அவர்கள் "இக்ரஃ பிஸ்மி ரப்பிக்கல்லதீ கலக்" என்ற அல்-அலக் வசனங்களைக் கொண்டு வந்தார்கள்.',
      si: 'ජිබ්‍රීල් (අලෛ) තුමාණන් "ඉක්රඅ බිස්මි රබ්බිකල්ලදී ඛලක්" යනුවෙන් පළමු වහී ගෙන ආහ.',
    },
  },
  {
    id: 'q18',
    number: 18,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah is equal to one-third (1/3) of the Noble Qur’an in reward, according to Sahih al-Bukhari?',
      ta: 'ஸஹீஹ் அல்-புகாரி அடிப்படையில், திருக்குர்ஆனின் மூன்றில் ஒரு பங்கிற்குச் சமமான சூரா எது?',
      si: 'සහීහ් අල්-බුහාරි අනුව අල්-කුර්ආනයේ තුනෙන් එකකට (1/3) සමාන කුසල ඇති සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Al-Mulk', 'Surah Al-Ikhlas', 'Surah Al-Kahf', 'Surah Al-Asr'],
      ta: ['சூரா அல்-முல்க்', 'சூரா அல்-இக்லாஸ்', 'சூரா அல்-கஹ்ஃப்', 'சூரா அல்-அஸ்ர்'],
      si: ['සූරා අල්-මුල්ක්', 'සූරා අල්-ඉඛ්ලාස්', 'සූරා අල්-කහ්ෆ්', 'සූරා අල්-අස්ර්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Sahih al-Bukhari 5013: Surah Al-Ikhlas ("Qul Huwa Allahu Ahad") is equivalent to one-third of the Qur’an.',
      ta: 'சூரா அல்-இக்லாஸ் திருக்குர்ஆனின் மூன்றில் ஒரு பங்கிற்குச் சமமாகும் (புகாரி 5013).',
      si: 'සූරා අල්-ඉඛ්ලාස් කුර්ආනයේ තුනෙන් එකකට සමාන බව බුහාරි 5013 හි සඳහන් වේ.',
    },
  },
  {
    id: 'q19',
    number: 19,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which verse is confirmed in Sahih Muslim as the greatest verse (A’zam Ayah) in the Book of Allah?',
      ta: 'ஸஹீஹ் முஸ்லிம் அடிப்படையில் அல்லாஹ்வின் வேதத்தில் உள்ள மிகச் சிறந்த வசனம் எது?',
      si: 'සහීහ් මුස්ලිම් හි සඳහන් වන අල්ලාහ්ගේ ග්‍රන්ථයේ ශ්‍රේෂ්ඨතම ආයතය කුමක්ද?',
    },
    options: {
      en: ['Ayatul Kursi (Al-Baqarah 2:255)', 'Amanar-Rasulu (2:285)', 'Bismillahir-Rahmanir-Rahim', 'Surah Al-Kawthar'],
      ta: ['ஆயத்துல் குர்ஸி (2:255)', 'ஆமனார் ரசூலு (2:285)', 'பிஸ்மில்லாஹிர் ரஹ்மானிர் ரஹீம்', 'சூரா அல்-கவ்ஸர்'],
      si: ['ආයතුල් කුර්සි (2:255)', 'ආමනර් රසූලු (2:285)', 'බිස්මිල්ලාහිර් රහ්මානිර් රහීම්', 'සූරා අල්-කව්සර්'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Reciting Ayatul Kursi after every obligatory prayer leaves only death between a believer and Paradise (Sahih an-Nasa’i).',
      ta: 'ஒவ்வொரு கடமையான தொழுகைக்குப் பிறகும் ஆயத்துல் குர்ஸி ஓதுபவருக்கு மரணமே சுவர்க்கத்திற்குத் தடையாக உள்ளது.',
      si: 'සෑම ෆර්ස් සලාතයකටම පසු ආයතුල් කුර්සි කියවීම මරණය හැර ස්වර්ගයට ඇති එකම බාධකය ඉවත් කරයි.',
    },
  },
  {
    id: 'q20',
    number: 20,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which two Prophets raised the foundations of the Holy Kaaba together in Makkah?',
      ta: 'மக்காவில் புனித கஃபாவின் அடித்தளத்தை இணைந்து உயர்த்திய இரு நபிமார்கள் யார்?',
      si: 'මක්කමේ පූජනීය කඅබාවේ අත්තිවාරම් එක්ව ඉහළ නැංවූ නබිවරුන් දෙදෙනා කවුද?',
    },
    options: {
      en: ['Musa & Harun (AS)', 'Ibrahim & Ismail (AS)', 'Dawud & Sulaiman (AS)', 'Zakariyya & Yahya (AS)'],
      ta: ['மூஸா & ஹாரூன் (அலை)', 'இப்ராஹீம் & இஸ்மாயீல் (அலை)', 'தாவூத் & சுலைமான் (அலை)', 'ஜகரிய்யா & யஹ்யா (அலை)'],
      si: ['මූසා සහ හාරූන් (අලෛ)', 'ඉබ්‍රාහීම් සහ ඉස්මාඊල් (අලෛ)', 'දාවූද් සහ සුලෛමාන් (අලෛ)', 'සකරිය්යා සහ යහ්යා (අලෛ)'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Surah Al-Baqarah 2:127: "And when Ibrahim was raising the foundations of the House with Ismail, saying: Our Lord, accept from us."',
      ta: 'சூரா அல்-பகரா 2:127: இப்ராஹீம் (அலை) அவர்களும் இஸ்மாயீல் (அலை) அவர்களும் கஃபாவின் அடித்தளத்தை உயர்த்தினார்கள்.',
      si: 'සූරා අල්-බකරා 2:127: ඉබ්‍රාහීම් සහ ඉස්මාඊල් (අලෛ) තුමන්ලා කඅබාවේ අත්තිවාරම් ඉහළ නැංවූහ.',
    },
  },
  {
    id: 'q21',
    number: 21,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Whose devoted search for water between Safa and Marwah is commemorated in the Sa’i ritual of Umrah?',
      ta: 'ஸஃபா மற்றும் மர்வாவிற்கு இடையே தண்ணீர் தேடி ஓடிய யாரின் தியாகத்தை நினைவுகூர்ந்து ஸஈ செய்கிறோம்?',
      si: 'සෆා සහ මර්වා අතර ජලය සොයමින් දිව ගිය කාගේ කැපවීම සිහිපත් කරමින් අපි සඊ කරන්නෙමුද?',
    },
    options: {
      en: ['Sarah (AS)', 'Hajar (mother of Ismail AS)', 'Maryam (AS)', 'Asiyah (AS)'],
      ta: ['ஸாரா (அலை)', 'ஹாஜர் (இஸ்மாயீல் அலை தாயார்)', 'மர்யம் (அலை)', 'ஆசியா (அலை)'],
      si: ['සාරා (අලෛ)', 'හාජර් (ඉස්මාඊල් අලෛගේ මව)', 'මර්යම් (අලෛ)', 'ආසියා (අලෛ)'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Sahih al-Bukhari 3364 narrates how Hajar ran 7 times between Safa and Marwah until Jibreel (AS) struck the earth and Zamzam gushed forth.',
      ta: 'ஹாஜர் (அலை) 7 முறை ஓடிய பின்னர் ஜிப்ரீல் (அலை) பூமியைத் தட்டியதும் ஜம்ஜம் நீர் ஊற்றெடுத்தது (புகாரி 3364).',
      si: 'හාජර් තුමිය 7 වතාවක් දිව යාමෙන් පසු ජිබ්‍රීල් (අලෛ) තුමා පොළොවට ගැසූ විට සම්සම් උල්පත මතු විය.',
    },
  },
  {
    id: 'q22',
    number: 22,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'How many total Surahs and Juz are in the Noble Qur’an?',
      ta: 'திருக்குர்ஆனில் மொத்தம் எத்தனை சூராக்கள் மற்றும் ஜுஸ்உகள் உள்ளன?',
      si: 'ශුද්ධ වූ අල්-කුර්ආනයේ මුළු සූරා ගණන සහ ජුස් ගණන කීයද?',
    },
    options: {
      en: ['110 Surahs · 28 Juz', '114 Surahs · 30 Juz', '120 Surahs · 30 Juz', '99 Surahs · 29 Juz'],
      ta: ['110 சூரா · 28 ஜுஸ்உ', '114 சூரா · 30 ஜுஸ்உ', '120 சூரா · 30 ஜுஸ்உ', '99 சூரா · 29 ஜுஸ்உ'],
      si: ['සූරා 110 · ජුස් 28', 'සූරා 114 · ජුස් 30', 'සූරා 120 · ජුස් 30', 'සූරා 99 · ජුස් 29'],
    },
    correctIndex: 1,
    explanation: {
      en: 'The Noble Qur’an consists of 114 Surahs divided into 30 Juz, all available in our Guide Quran Reader tab.',
      ta: 'திருக்குர்ஆன் 114 சூராக்கள் மற்றும் 30 ஜுஸ்உகளைக் கொண்டுள்ளது.',
      si: 'අල්-කුර්ආනය සූරා 114 කින් සහ ජුස් 30 කින් සමන්විත වේ.',
    },
  },
  {
    id: 'q23',
    number: 23,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah is the longest in the Qur’an, containing 286 verses?',
      ta: 'திருக்குர்ஆனில் 286 வசனங்களைக் கொண்ட மிக நீண்ட சூரா எது?',
      si: 'ආයත් 286 කින් සමන්විත අල්-කුර්ආනයේ දීර්ඝතම සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Aal-e-Imran', 'Surah Al-Baqarah', 'Surah An-Nisa', 'Surah Al-A’raf'],
      ta: ['சூரா ஆல இம்ரான்', 'சூரா அல்-பகரா', 'சூரா அந்-நிஸா', 'சூரா அல்-அஃராஃப்'],
      si: ['සූරා ආල ඉම්රාන්', 'සූරා අල්-බකරා', 'සූරා අන්-නිසා', 'සූරා අල්-අඅරාෆ්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Surah Al-Baqarah (Surah 2) has 286 ayahs; reciting it in a home drives away Shaytan (Sahih Muslim 780).',
      ta: 'சூரா அல்-பகரா 286 வசனங்களைக் கொண்டது; இதை ஓதும் வீட்டிலிருந்து ஷைத்தான் விரண்டோடுகிறான் (முஸ்லிம் 780).',
      si: 'සූරා අල්-බකරා හි ආයත් 286 ක් ඇත; එය කියවන නිවසින් ෂෛතාන් පලා යයි (මුස්ලිම් 780).',
    },
  },
  {
    id: 'q24',
    number: 24,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Prophet’s Dua inside the belly of the whale is recited by believers in distress: "La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin"?',
      ta: '"லாயிலாஹ இல்லா அன்த்த சுப்ஹானக்க இன்னீ குன்து மினழ் ழாலிமீன்" என்ற துஆவை திமிங்கலத்தின் வயிற்றில் ஓதிய நபி யார்?',
      si: 'තල්මසාගේ කුස තුළ සිට "ලා ඉලාහ ඉල්ලා අන්ත සුබ්හානක..." යනුවෙන් දුවා කළ නබිතුමා කවුද?',
    },
    options: {
      en: ['Prophet Nuh (AS)', 'Prophet Yunus (AS)', 'Prophet Ayyub (AS)', 'Prophet Musa (AS)'],
      ta: ['நபி நூஹ் (அலை)', 'நபி யூனுஸ் (அலை)', 'நபி அய்யூப் (அலை)', 'நபி மூஸா (அலை)'],
      si: ['නූහ් නබි (අලෛ)', 'යූනුස් නබි (අලෛ)', 'අයියූබ් නබි (අලෛ)', 'මූසා නබි (අලෛ)'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Surah Al-Anbiya 21:87: Allah answered Yunus (AS) and saved him from distress, and likewise saves the believers.',
      ta: 'சூரா அல்-அன்பியா 21:87: அல்லாஹ் யூனுஸ் (அலை) அவர்களின் துஆவை ஏற்றுக் காப்பாற்றினான்.',
      si: 'සූරා අල්-අන්බියා 21:87 හි යූනුස් (අලෛ) තුමාගේ මෙම දුවාව අල්ලාහ් පිළිගත් බව සඳහන් වේ.',
    },
  },
  {
    id: 'q25',
    number: 25,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah in the Qur’an does NOT begin with "Bismillahir-Rahmanir-Rahim"?',
      ta: 'திருக்குர்ஆனில் "பிஸ்மில்லாஹிர் ரஹ்மானிர் ரஹீம்" உடன் ஆரம்பிக்காத சூரா எது?',
      si: '"බිස්මිල්ලාහිර් රහ්මානිර් රහීම්" වලින් ආරම්භ නොවන කුර්ආන් සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Al-Anfal', 'Surah At-Tawbah (9)', 'Surah An-Naml', 'Surah Al-Hashr'],
      ta: ['சூரா அல்-அன்ஃபால்', 'சூரா அத்-தவ்பா (9)', 'சூரா அந்-நம்ல்', 'சூரா அல்-ஹஷ்ர்'],
      si: ['සූරා අල්-අන්ෆාල්', 'සූරා අත්-තව්බා (9)', 'සූරා අන්-නම්ල්', 'සූරා අල්-හෂ්ර්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Surah At-Tawbah (9) begins without Bismillah, while Surah An-Naml (27:30) contains an extra Bismillah inside the letter of Sulaiman (AS).',
      ta: 'சூரா அத்-தவ்பா பிஸ்மில்லாஹ் இன்றித் தொடங்கும்; சூரா அந்-நம்லில் இரண்டு பிஸ்மில்லாஹ் உள்ளது.',
      si: 'සූරා අත්-තව්බා බිස්මිල්ලාහ් නොමැතිව ආරම්භ වන අතර සූරා අන්-නම්ල් හි බිස්මිල්ලාහ් දෙකක් ඇත.',
    },
  },
  {
    id: 'q26',
    number: 26,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah does the Prophet (PBUH) recommend reciting every Friday so light shines between two Fridays?',
      ta: 'ஒவ்வொரு வெள்ளிக்கிழமையும் ஓதுவதால் இரு ஜும்ஆக்களுக்கு இடையே ஒளி கிடைக்கும் என நபி (ஸல்) கூறிய சூரா எது?',
      si: 'සෑම සිකුරාදා දිනකම කියවීමෙන් ජුමුආ දෙකක් අතර ආලෝකය ලැබෙන බව නබි (සල්) පැවසූ සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Al-Kahf (18)', 'Surah Al-Mulk (67)', 'Surah Al-Waqi’ah (56)', 'Surah Al-Jumu’ah (62)'],
      ta: ['சூரா அல்-கஹ்ஃப் (18)', 'சூரா அல்-முல்க் (67)', 'சூரா அல்-வாகிஆ (56)', 'சூரா அல்-ஜுமுஆ (62)'],
      si: ['සූරා අල්-කහ්ෆ් (18)', 'සූරා අල්-මුල්ක් (67)', 'සූරා අல்-වාකිආ (56)', 'සූරා අල්-ජුමුආ (62)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Narrated by al-Hakim & al-Bayhaqi (Sahih by Al-Albani): "Whoever recites Surah al-Kahf on Friday will have a light shining between the two Fridays."',
      ta: 'வெள்ளிக்கிழமை சூரா அல்-கஹ்ஃப் ஓதுபவருக்கு இரு ஜும்ஆக்களுக்கு இடையே ஒளி பிரகாசிக்கும் (அல்பானி — ஸஹீஹ்).',
      si: 'සිකුරාදා සූරා අල්-කහ්ෆ් කියවන අයට සිකුරාදා දෙක අතර ආලෝකයක් විහිදේ (අල්-අල්බානි — සහීහ්).',
    },
  },
  {
    id: 'q27',
    number: 27,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'During which blessed night journey were the five daily obligatory prayers (Salah) gifted to the Ummah?',
      ta: 'ஐவேளைத் தொழுகைகள் நமது உம்மத்திற்கு எந்தப் புனிதப் பயணத்தின் போது பரிசளிக்கப்பட்டன?',
      si: 'දෛනික පස්වේල සලාතය උම්මතයට දායාද කරන ලද්දේ කුමන ආශිර්වාද ලත් ගමනේදීද?',
    },
    options: {
      en: ['Hijrah to Madinah', 'Al-Isra wal-Mi’raj', 'Treaty of Hudaybiyyah', 'Conquest of Makkah'],
      ta: ['மதீனா ஹிஜ்ரத்', 'அல்-இஸ்ரா வல்-மிஃராஜ்', 'ஹுதைபியா உடன்படிக்கை', 'மக்கா வெற்றி'],
      si: ['මදීනා හිජ්රත් ගමන', 'අල්-ඉස්රා වල්-මිඅරාජ්', 'හුදයිබියා ගිවිසුම', 'මක්කම ජයග්‍රහණය'],
    },
    correctIndex: 1,
    explanation: {
      en: 'On the night of Al-Isra wal-Mi’raj, the Prophet (PBUH) travelled from Makkah to Al-Aqsa and ascended above the seven heavens.',
      ta: 'இஸ்ரா வல்-மிஃராஜ் இரவில் ஐவேளைத் தொழுகை கடமையாக்கப்பட்டது (புகாரி 349).',
      si: 'අල්-ඉස්රා වල්-මිඅරාජ් රාත්‍රියේදී පස්වේල සලාතය නියම කරන ලදී (බුහාරි 349).',
    },
  },
  {
    id: 'q28',
    number: 28,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'How many Muslims fought alongside Prophet Muhammad (PBUH) at the decisive Battle of Badr in 2 AH?',
      ta: 'ஹிஜ்ரி 2-ல் நடைபெற்ற பத்ர் போரில் நபி (ஸல்) அவர்களுடன் எத்தனை முஸ்லிம்கள் கலந்துகொண்டனர்?',
      si: 'හිජ්රි 2 දී පැවති බද්ර් සටනේදී නබි (සල්) තුමාණන් සමඟ මුස්ලිම්වරුන් කී දෙනෙකු සටන් කළහුද?',
    },
    options: {
      en: ['Around 313', 'Around 1,000', 'Around 3,000', 'Around 10,000'],
      ta: ['சுமார் 313 பேர்', 'சுமார் 1,000 பேர்', 'சுமார் 3,000 பேர்', 'சுமார் 10,000 பேர்'],
      si: ['ආසන්න වශයෙන් 313 ක්', 'ආසන්න වශයෙන් 1,000 ක්', 'ආසන්න වශයෙන් 3,000 ක්', 'ආසන්න වශයෙන් 10,000 ක්'],
    },
    correctIndex: 0,
    explanation: {
      en: 'About 313 poorly armed Muslims achieved victory through Allah’s help and angels sent down (Surah Aal-e-Imran 3:123–125).',
      ta: 'சுமார் 313 முஸ்லிம்கள் அல்லாஹ்வின் உதவியால் பத்ரில் மகத்தான வெற்றி பெற்றனர் (ஆல இம்ரான் 3:123).',
      si: 'ආසන්න වශයෙන් මුස්ලිම්වරුන් 313 දෙනෙකු අල්ලාහ්ගේ උපකාරයෙන් බද්ර් ජයග්‍රහණය ලැබූහ.',
    },
  },
  {
    id: 'q29',
    number: 29,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'In which Hijri year did the peaceful Conquest of Makkah (Fath Makkah) take place?',
      ta: 'மக்கா வெற்றி (ஃபத்ஹு மக்கா) எந்த ஹிஜ்ரி ஆண்டில் நடைபெற்றது?',
      si: 'මක්කම සාමකාමීව ජයග්‍රහණය කිරීම (ෆත්හ් මක්කා) සිදු වූයේ කුමන හිජ්රි වර්ෂයේද?',
    },
    options: {
      en: ['4 AH', '6 AH', '8 AH', '10 AH'],
      ta: ['ஹிஜ்ரி 4', 'ஹிஜ்ரி 6', 'ஹிஜ்ரி 8', 'ஹிஜ்ரி 10'],
      si: ['හිජ්රි 4', 'හිජ්රි 6', 'හිජ්රි 8', 'හිජ්රි 10'],
    },
    correctIndex: 2,
    explanation: {
      en: 'In Ramadan 8 AH, the Prophet (PBUH) entered Makkah peacefully with 10,000 companions and purified the Kaaba of 360 idols.',
      ta: 'ஹிஜ்ரி 8 ரமளானில் 10,000 தோழர்களுடன் மக்காவில் நுழைந்து கஃபாவைச் சுத்தப்படுத்தினார்கள்.',
      si: 'හිජ්රි 8 රමදාන් මාසයේදී සහාබාවරුන් 10,000 ක් සමඟ මක්කමට පිවිස කඅබාව පිරිසිදු කළහ.',
    },
  },
  {
    id: 'q30',
    number: 30,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah is named after Prophet Yusuf (AS) and narrates his complete story of patience from the well to Egypt?',
      ta: 'கிணற்றிலிருந்து எகிப்து ஆட்சி வரை பொறுமையின் வரலாற்றை முழுமையாகக் கூறும் நபியின் பெயரிலான சூரா எது?',
      si: 'ළිඳේ සිට ඊජිප්තුවේ පාලනය දක්වා ඉවසීමේ සම්පූර්ණ කතාව විස්තර කරන නබිවරයාගේ නමින් ඇති සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Hud', 'Surah Yusuf (12)', 'Surah Ibrahim', 'Surah Maryam'],
      ta: ['சூரா ஹூத்', 'சூரா யூசுஃப் (12)', 'சூரா இப்ராஹீம்', 'சூரா மர்யம்'],
      si: ['සූරා හූද්', 'සූරා යූසුෆ් (12)', 'සූරා ඉබ්‍රාහීම්', 'සූරා මර්යම්'],
    },
    correctIndex: 1,
    explanation: {
      en: 'Allah describes Surah Yusuf as "Ahsan al-Qasas" (the best of stories) in Surah Yusuf 12:3.',
      ta: 'அல்லாஹ் சூரா யூசுஃபை "மிக அழகிய வரலாறு" (அஹ்ஸனுல் கஸஸ்) எனக் குறிப்பிடுகிறான் (12:3).',
      si: 'සූරා යූසුෆ් 12:3 හි අල්ලාහ් එය "හොඳම කතාන්දරය" (අහ්සනුල් කසස්) ලෙස හඳුන්වයි.',
    },
  },
  {
    id: 'q31',
    number: 31,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Who was the chief scribe appointed by Abu Bakr as-Siddiq (RA) and Uthman ibn Affan (RA) to compile and standardize the written Mushaf?',
      ta: 'அபூபக்கர் (ரலி) மற்றும் உஸ்மான் (ரலி) காலத்தில் திருக்குர்ஆனை முஸ்ஹஃபாகத் தொகுக்கும் பணியை வழிநடத்திய தலைமை எழுத்தர் யார்?',
      si: 'අබූ බක්ර් (රලි) සහ උස්මාන් (රලි) කාලයේදී අල්-කුර්ආනය ග්‍රන්ථාරූඪ කිරීමට නායකත්වය දුන් ප්‍රධාන ලේඛකයා කවුද?',
    },
    options: {
      en: ['Zayd ibn Thabit (RA)', 'Abdullah ibn Abbas (RA)', 'Mu’adh ibn Jabal (RA)', 'Abu Hurayrah (RA)'],
      ta: ['ஸைத் இப்னு தாபித் (ரலி)', 'அப்துல்லாஹ் இப்னு அப்பாஸ் (ரலி)', 'முஆத் இப்னு ஜபல் (ரலி)', 'அபூ ஹுரைரா (ரலி)'],
      si: ['සයිද් ඉබ්නු සාබිත් (රලි)', 'අබ්දුල්ලාහ් ඉබ්නු අබ්බාස් (රලි)', 'මුආද් ඉබ්නු ජබල් (රලි)', 'අබූ හුරෛරා (රලි)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Zayd ibn Thabit (RA), one of the main revelation scribes, led the meticulous verification of every ayah from written and memorized sources.',
      ta: 'வஹீ எழுத்தரான ஸைத் இப்னு தாபித் (ரலி) மிகத் துல்லியமாக முஸ்ஹஃபைத் தொகுத்தார்கள் (புகாரி 4986).',
      si: 'වහී ලේඛක සයිද් ඉබ්නු සාබිත් (රලි) තුමා මුස්හෆය එක්රැස් කිරීමේ කාර්යය මෙහෙයවීය (බුහාරි 4986).',
    },
  },
  {
    id: 'q32',
    number: 32,
    category: "Qur'an, Prophets & History",
    question: {
      en: 'Which Surah protects the believer in the grave and intercedes for its reciter if read regularly (especially before sleep)?',
      ta: 'தொடர்ந்து (குறிப்பாக உறங்கும் முன்) ஓதி வருபவருக்கு கப்ரின் வேதனையிலிருந்து பாதுகாப்பும் பரிந்துரையும் அளிக்கும் சூரா எது?',
      si: 'නිතිපතා (විශේෂයෙන් නින්දට පෙර) කියවන පුද්ගලයාට මිනීවළේ දඬුවමින් ආරක්ෂාව හා මැදිහත්වීම ලබාදෙන සූරාව කුමක්ද?',
    },
    options: {
      en: ['Surah Al-Mulk (67)', 'Surah Al-Qadr (97)', 'Surah Al-Fil (105)', 'Surah Al-Fajr (89)'],
      ta: ['சூரா அல்-முல்க் (67)', 'சூரா அல்-கத்ர் (97)', 'சூரா அல்-ஃபீல் (105)', 'சூரா அல்-ஃபஜ்ர் (89)'],
      si: ['සූරා අල්-මුල්ක් (67)', 'සූරා අල්-කද්ර් (97)', 'සූරා අල්-ෆීල් (105)', 'සූරා අල්-ෆජ්ර් (89)'],
    },
    correctIndex: 0,
    explanation: {
      en: 'Jami` at-Tirmidhi 2891 (Hasan, graded Sahih by Al-Albani): Surah Al-Mulk (30 ayahs) intercedes for its reciter until they are forgiven.',
      ta: '30 வசனங்களைக் கொண்ட சூரா அல்-முல்க், அதை ஓதியவருக்கு மன்னிப்பு கிடைக்கும் வரை பரிந்துரை செய்யும் (திர்மிதி 2891).',
      si: 'ආයත් 30 කින් යුත් සූරා අල්-මුල්ක් එය කියවන්නාට සමාව ලැබෙන තෙක් මැදිහත් වේ (තිර්මිදි 2891).',
    },
  },
];
