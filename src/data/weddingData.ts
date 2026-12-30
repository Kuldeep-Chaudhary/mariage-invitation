/**
 * ============================================================================
 *  CENTRALIZED WEDDING DATA FILE
 * ============================================================================
 *  Edit ALL wedding details right here — names, parents, grandparents, dates,
 *  venues, events, Hindi/English copy, music, WhatsApp RSVP, and visibility.
 *  No need to touch any component files!
 */

export type Language = 'hi' | 'en';

export interface BilingualText {
  hi: string;
  en: string;
}

export interface PersonDetails {
  prefix: BilingualText;
  firstName: BilingualText;
  fullName: BilingualText;
  grandparentLabel: BilingualText;
  grandparents: BilingualText[];
  parentLabel: BilingualText;
  parents: BilingualText[];
  cityLabel: BilingualText;
  city: BilingualText;
}

export interface WeddingEvent {
  id: string;
  day: BilingualText;
  date: BilingualText;
  time: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  venue: BilingualText;
  address: BilingualText;
  dressCode: BilingualText;
  icon: 'sun' | 'leaf' | 'music' | 'flame' | 'sparkles' | 'heart';
  accentColor: string;
  mapUrl: string;
  /** ISO start/end timestamps for "Add to Calendar" (IST +05:30) */
  startIso: string;
  endIso: string;
}

export interface FamilyMemberGroup {
  heading: BilingualText;
  names: BilingualText[];
}

export const weddingData = {
  /** Default language when the invite opens ('hi' or 'en') */
  defaultLanguage: 'hi' as Language,

  /** Show/hide optional sections effortlessly */
  sections: {
    countdown: true,
    scratchCards: true,
    events: true,
    family: true,
    rsvp: true,
  },

  /** Audio settings: put an MP3 at public/music.mp3 and set audioUrl: '/music.mp3'
   *  If left empty (''), a soft Rajasthani-inspired tanpura & bell chime plays
   *  via Web Audio API when unmuted — zero broken external links! */
  audio: {
    enabled: true,
    audioUrl: '',
    label: {
      hi: 'संगीत',
      en: 'Music',
    },
  },

  /** Wax seal monogram on the landing scroll */
  monogram: 'M·S',

  /** Wedding date & time (used for countdown & calendar) */
  weddingDate: {
    iso: '2026-12-11T19:00:00+05:30',
    displayFull: {
      hi: '11 दिसंबर 2026 · जसवन्तगढ़',
      en: '11 December 2026 · Jaswantgarh',
    },
    month: {
      hi: 'दिसंबर',
      en: 'DEC',
    },
    day: {
      hi: '११',
      en: '11',
    },
    year: {
      hi: '२०२६',
      en: '2026',
    },
    weekday: {
      hi: 'शुक्रवार',
      en: 'Friday',
    },
    venueCity: {
      hi: 'जसवन्तगढ़, राजस्थान',
      en: 'Jaswantgarh, Rajasthan',
    },
  },

  /** Cover (closed scroll) screen text */
  cover: {
    welcomeHeading: {
      hi: 'पधारो म्हारे देस',
      en: 'Padharo Mhare Desh',
    },
    subtitle: {
      hi: 'मानसी संग सौरभ · विवाह निमंत्रण',
      en: 'Mansi weds Sourabh · Wedding Invitation',
    },
    tapPrompt: {
      hi: 'मोहर छूकर खोलें',
      en: 'Tap the seal to unroll',
    },
    openingText: {
      hi: 'मंगल उत्सव खुल रहा है...',
      en: 'Unrolling the royal invite...',
    },
  },

  /** Couple names */
  couple: {
    brideFirst: { hi: 'मानसी', en: 'Mansi' },
    groomFirst: { hi: 'सौरभ', en: 'Sourabh' },
    connector: { hi: 'संग', en: 'weds' },
    brideFull: { hi: 'मानसी चोरड़िया', en: 'Mansi Choraria' },
    groomFull: { hi: 'सौरभ सिंघवी', en: 'Sourabh Singhvi' },
    hashtag: '#MansiWedsSourabh',
  },

  /** Invocation & sacred Jain blessings */
  invocation: {
    topMantras: [
      { hi: '॥ जय भिक्षु ॥', en: '|| Jai Bhikshu ||' },
      { hi: '॥ जय महाश्रमण ॥', en: '|| Jai Mahashraman ||' },
    ],
    ganeshHeading: {
      hi: '॥ श्री गणेशाय नमः ॥',
      en: '|| Shri Ganeshaya Namah ||',
    },
    ganeshVerse: {
      hi: ['विघ्न हरण मंगल करण, गणनायक गणराज ।', 'प्रथम निमन्त्रण आपको, सकल सुधारो काज ॥'],
      en: [
        'Remover of obstacles, harbinger of auspicious beginnings,',
        'Our very first invitation is to You — bless this sacred union.',
      ],
    },
    jainHeading: {
      hi: '॥ जय तुलसी ॥',
      en: '|| Jai Tulsi ||',
    },
    jainVerse: {
      hi: ['मंगलम् भगवान वीरो, मंगलम् गौतमो गणी ।', 'मंगलम् स्थुलिभद्राया, जैन धर्मोस्तु मंगलम् ॥'],
      en: [
        'Auspicious is Lord Mahavira, auspicious is Ganadhar Gautam,',
        'Auspicious is Acharya Sthulibhadra, auspicious is Jain Dharma.',
      ],
    },
    scrollHint: {
      hi: 'आगे देखें',
      en: 'Scroll down',
    },
  },

  /** Chapter 1: Sneh Nimantran & Bride/Groom Scrolls */
  chapter1: {
    badge: { hi: 'अध्याय १', en: 'Chapter 1' },
    titlePrimary: { hi: 'स्नेह', en: 'Warm' },
    titleSecondary: { hi: 'निमंत्रण', en: 'Invitation' },
    introLine: {
      hi: 'परम पूज्य गुरुदेव की असीम कृपा एवं पूर्वजों के आशीर्वाद से हमारे परिवार के इस पावन मांगलिक उत्सव में आप सपरिवार सादर आमंत्रित हैं।',
      en: 'With the boundless grace of Pujya Gurudev and the blessings of our ancestors, we joyfully invite you and your family to celebrate this sacred union.',
    },
    venueCaption: {
      hi: 'शाही राजस्थानी आंगन · शुभ विवाह स्थल (डेमो चित्र)',
      en: 'Royal Rajasthani Courtyard · Wedding Venue (Demo Artwork)',
    },
    bride: {
      prefix: { hi: 'आयुष्मती', en: 'Ayushmati' },
      firstName: { hi: 'मानसी', en: 'Mansi' },
      fullName: { hi: 'मानसी चोरड़िया', en: 'Mansi Choraria' },
      grandparentLabel: { hi: 'सुपौत्री', en: 'Granddaughter of' },
      grandparents: [
        { hi: 'स्व. श्रीमती कमला देवी जैन', en: 'Late Smt. Kamla Devi Jain' },
        { hi: 'स्व. श्री भंवरलाल जी जैन', en: 'Late Shri Bhanwarlal Ji Jain' },
      ],
      parentLabel: { hi: 'सुपुत्री', en: 'Daughter of' },
      parents: [
        { hi: 'श्रीमती सुनीता देवी जैन', en: 'Smt. Sunita Devi Jain' },
        { hi: 'श्री राजेश जी जैन', en: 'Shri Rajesh Ji Jain' },
      ],
      cityLabel: { hi: 'निवासी', en: 'From' },
      city: { hi: 'सुजानगढ़ (डेमो)', en: 'Sujangarh (Demo)' },
    } as PersonDetails,
    groom: {
      prefix: { hi: 'आयुष्मान्', en: 'Ayushman' },
      firstName: { hi: 'सौरभ', en: 'Sourabh' },
      fullName: { hi: 'सौरभ सिंघवी', en: 'Sourabh Singhvi' },
      grandparentLabel: { hi: 'सुपौत्र', en: 'Grandson of' },
      grandparents: [
        { hi: 'स्व. श्रीमती शान्ति देवी', en: 'Late Smt. Shanti Devi' },
        { hi: 'स्व. श्री मोहनलाल जी', en: 'Late Shri Mohanlal Ji' },
      ],
      parentLabel: { hi: 'सुपुत्र', en: 'Son of' },
      parents: [
        { hi: 'श्रीमती मीना देवी', en: 'Smt. Meena Devi' },
        { hi: 'श्री अशोक जी', en: 'Shri Ashok Ji' },
      ],
      cityLabel: { hi: 'निवासी', en: 'From' },
      city: { hi: 'डीडवाना (डेमो)', en: 'Didwana (Demo)' },
    } as PersonDetails,
  },

  /** Chapter 2: Bandhej Scratch-to-Reveal Date */
  chapter2: {
    badge: { hi: 'अध्याय २', en: 'Chapter 2' },
    titlePrimary: { hi: 'शुभ', en: 'Save the' },
    titleSecondary: { hi: 'तिथि', en: 'Date' },
    subtitle: {
      hi: 'हमारे खास दिन को जानने के लिए बंधेज कार्ड खुरचें',
      en: 'Scratch the Bandhej cards to reveal our auspicious date',
    },
    scratchLabel: { hi: 'खुरचें', en: 'Scratch' },
    monthLabel: { hi: 'माह', en: 'Month' },
    dayLabel: { hi: 'तिथि', en: 'Date' },
    yearLabel: { hi: 'वर्ष', en: 'Year' },
    helperText: {
      hi: 'उंगली या माउस से खुरचें ।',
      en: 'Use your finger or mouse to scratch.',
    },
    revealAllBtn: {
      hi: 'सीधे तिथि देखें',
      en: 'Reveal date',
    },
    revealedBanner: {
      hi: 'शुक्रवार · ११ दिसंबर २०२६ · आपका स्नेहिल आगमन अपेक्षित है!',
      en: 'Friday · 11 December 2026 · We await your presence!',
    },
  },

  /** Chapter 3: Countdown */
  countdown: {
    badge: { hi: 'अध्याय ३', en: 'Chapter 3' },
    titlePrimary: { hi: 'मंगल', en: 'Counting' },
    titleSecondary: { hi: 'प्रतीक्षा', en: 'Down' },
    subtitle: {
      hi: 'शहनाई की गूंज और सात फेरों में अब शेष समय',
      en: 'Moments remaining until the sacred celebrations begin',
    },
    units: {
      days: { hi: 'दिन', en: 'Days' },
      hours: { hi: 'घंटे', en: 'Hours' },
      minutes: { hi: 'मिनट', en: 'Mins' },
      seconds: { hi: 'सेकंड', en: 'Secs' },
    },
    celebratingText: {
      hi: 'शुभ विवाह उत्सव आरंभ हो चुका है! पधारिये।',
      en: 'The wedding celebrations are underway! Welcome.',
    },
  },

  /** Chapter 4: Wedding Events Itinerary */
  chapterEvents: {
    badge: { hi: 'अध्याय ४', en: 'Chapter 4' },
    titlePrimary: { hi: 'मांगलिक', en: 'Wedding' },
    titleSecondary: { hi: 'कार्यक्रम', en: 'Itinerary' },
    subtitle: {
      hi: 'हर रस्म, हर उत्सव — आपके संग और भी खास (डेमो विवरण)',
      en: 'Every ritual made brighter with your blessings (demo details)',
    },
    dressCodeLabel: { hi: 'परिधान', en: 'Attire' },
    mapBtn: { hi: 'मानचित्र देखें', en: 'View Map' },
    calendarBtn: { hi: 'कैलेंडर में जोड़ें', en: 'Add to Calendar' },
    list: [
      {
        id: 'vinayak',
        day: { hi: 'गुरुवार', en: 'Thursday' },
        date: { hi: '10 दिसंबर 2026', en: '10 Dec 2026' },
        time: { hi: 'प्रातः 9:15 बजे', en: '9:15 AM' },
        title: { hi: 'विनायक स्थापना एवं बान', en: 'Vinayak Sthapana & Ban' },
        subtitle: {
          hi: 'गणेश वंदना व मंगल गीतों के साथ शुभारंभ',
          en: 'Auspicious beginning with prayers & folk songs',
        },
        venue: { hi: 'राजमहल वाटिका', en: 'Rajmahal Vatika' },
        address: { hi: 'जसवन्तगढ़, राजस्थान', en: 'Jaswantgarh, Rajasthan' },
        dressCode: { hi: 'केसरिया / पीला पारंपरिक', en: 'Saffron / Yellow Traditional' },
        icon: 'sparkles',
        accentColor: '#d97706',
        mapUrl: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
        startIso: '20261210T034500Z',
        endIso: '20261210T060000Z',
      },
      {
        id: 'haldi-mehndi',
        day: { hi: 'गुरुवार', en: 'Thursday' },
        date: { hi: '10 दिसंबर 2026', en: '10 Dec 2026' },
        time: { hi: 'दोपहर 12:30 बजे', en: '12:30 PM' },
        title: { hi: 'हल्दी एवं मेहंदी उत्सव', en: 'Haldi & Mehndi Utsav' },
        subtitle: {
          hi: 'पीले फूलों, मेहंदी और हंसी-ठिठोली के रंग',
          en: 'Marigold hues, henna art, music & laughter',
        },
        venue: { hi: 'आंगन लॉन, राजमहल वाटिका', en: 'Aangan Lawn, Rajmahal Vatika' },
        address: { hi: 'जसवन्तगढ़, राजस्थान', en: 'Jaswantgarh, Rajasthan' },
        dressCode: { hi: 'पीला या हरा बंधेज', en: 'Sunshine Yellow or Green' },
        icon: 'leaf',
        accentColor: '#15803d',
        mapUrl: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
        startIso: '20261210T070000Z',
        endIso: '20261210T103000Z',
      },
      {
        id: 'sangeet',
        day: { hi: 'गुरुवार', en: 'Thursday' },
        date: { hi: '10 दिसंबर 2026', en: '10 Dec 2026' },
        time: { hi: 'सायं 7:00 बजे', en: '7:00 PM' },
        title: { hi: 'महिला संगीत एवं संध्या', en: 'Sangeet Sandhya' },
        subtitle: {
          hi: 'सुर, ताल, नृत्य और पारिवारिक स्नेह की शाम',
          en: 'An evening of melodies, dance & joyful celebration',
        },
        venue: { hi: 'दरबार हॉल', en: 'Darbar Hall' },
        address: { hi: 'जसवन्तगढ़, राजस्थान', en: 'Jaswantgarh, Rajasthan' },
        dressCode: { hi: 'रॉयल इंडिगो / एथनिक ग्लैम', en: 'Royal Indigo / Ethnic Glam' },
        icon: 'music',
        accentColor: '#1e3a8a',
        mapUrl: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
        startIso: '20261210T133000Z',
        endIso: '20261210T173000Z',
      },
      {
        id: 'mayra',
        day: { hi: 'शुक्रवार', en: 'Friday' },
        date: { hi: '11 दिसंबर 2026', en: '11 Dec 2026' },
        time: { hi: 'प्रातः 10:30 बजे', en: '10:30 AM' },
        title: { hi: 'मायरा (भात) एवं प्रीतिभोज', en: 'Mayra (Bhaat) & Lunch' },
        subtitle: {
          hi: 'ननिहाल पक्ष का स्नेहपूर्ण स्वागत व सत्कार',
          en: 'Traditional maternal welcome & festive Jain feast',
        },
        venue: { hi: 'राजमहल वाटिका प्रांगण', en: 'Rajmahal Vatika Courtyard' },
        address: { hi: 'जसवन्तगढ़, राजस्थान', en: 'Jaswantgarh, Rajasthan' },
        dressCode: { hi: 'चुनरी / गुलाबी पारंपरिक', en: 'Chunri / Festive Pink' },
        icon: 'sun',
        accentColor: '#be185d',
        mapUrl: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
        startIso: '20261211T050000Z',
        endIso: '20261211T083000Z',
      },
      {
        id: 'baraat-pheras',
        day: { hi: 'शुक्रवार', en: 'Friday' },
        date: { hi: '11 दिसंबर 2026', en: '11 Dec 2026' },
        time: { hi: 'सायं 6:30 बजे', en: '6:30 PM' },
        title: { hi: 'बारात स्वागत, वरमाला व पाणिग्रहण', en: 'Baraat, Varmala & Pheras' },
        subtitle: {
          hi: 'तोरण, वरमाला और पवित्र सात फेरों का शुभ लग्न',
          en: 'Royal Baraat welcome, garland exchange & sacred vows',
        },
        venue: { hi: 'मुख्य मंडप, राजमहल वाटिका', en: 'Main Mandap, Rajmahal Vatika' },
        address: { hi: 'जसवन्तगढ़, राजस्थान', en: 'Jaswantgarh, Rajasthan' },
        dressCode: { hi: 'शाही राजस्थानी परिधान', en: 'Royal Rajasthani Attire' },
        icon: 'flame',
        accentColor: '#9d174d',
        mapUrl: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
        startIso: '20261211T130000Z',
        endIso: '20261211T173000Z',
      },
    ] as WeddingEvent[],
  },

  /** Chapter 5: Family Blessings (Darshnabhilashi / Vineet) */
  chapterFamily: {
    badge: { hi: 'अध्याय ५', en: 'Chapter 5' },
    titlePrimary: { hi: 'स्नेहिल', en: 'With Best' },
    titleSecondary: { hi: 'आमंत्रण', en: 'Compliments' },
    groups: [
      {
        heading: { hi: 'दर्शनाभिलाषी', en: 'Darshnabhilashi' },
        names: [
          { hi: 'समस्त जैन परिवार एवं परिजन', en: 'All Jain Family Members & Relatives' },
          { hi: 'श्री सुरेश जी, श्री महेश जी (डेमो)', en: 'Shri Suresh Ji, Shri Mahesh Ji (Demo)' },
        ],
      },
      {
        heading: { hi: 'बाल आग्रह', en: 'Little Inviters' },
        names: [
          { hi: '“मेरी बुआ/दीदी की शादी में ज़रूर-ज़रूर आना!”', en: '“Please do come to celebrate our Didi’s wedding!”' },
          { hi: 'आरव · आन्या · विवान (डेमो)', en: 'Aarav · Anya · Vivaan (Demo)' },
        ],
      },
      {
        heading: { hi: 'विनीत', en: 'Warmly Invited By' },
        names: [
          { hi: 'श्रीमती सुनीता देवी एवं श्री राजेश जी जैन', en: 'Smt. Sunita Devi & Shri Rajesh Ji Jain' },
          { hi: 'समस्त मित्रगण एवं शुभचिंतक', en: 'All Friends & Well-Wishers' },
        ],
      },
    ] as FamilyMemberGroup[],
  },

  /** Chapter 6: RSVP (Sends formatted message via WhatsApp) */
  rsvp: {
    badge: { hi: 'अध्याय ६', en: 'Chapter 6' },
    titlePrimary: { hi: 'आगमन', en: 'RSVP &' },
    titleSecondary: { hi: 'सूचना', en: 'Wishes' },
    subtitle: {
      hi: 'कृपया अपने शुभ आगमन की सूचना एवं आशीर्वाद साझा करें',
      en: 'Please share your attendance confirmation & warm blessings',
    },
    /** Replace with real country-code + 10-digit WhatsApp number (e.g. '9198XXXXXXXX') */
    whatsappNumber: '919800000000',
    phoneDisplay: '+91 98000 00000 (Demo)',
    fields: {
      nameLabel: { hi: 'आपका शुभ नाम', en: 'Your Full Name' },
      namePlaceholder: { hi: 'जैसे: श्री रमेश जी जैन', en: 'e.g. Mr. Ramesh Jain' },
      guestsLabel: { hi: 'आने वाले सदस्यों की संख्या', en: 'Number of Guests' },
      statusLabel: { hi: 'क्या आप पधार रहे हैं?', en: 'Will you join us?' },
      yesOption: { hi: 'जी हाँ, सपरिवार पधारेंगे', en: 'Joyfully Attending' },
      maybeOption: { hi: 'शुभकामनाएँ प्रेषित', en: 'Sending Blessings' },
      messageLabel: { hi: 'शुभ संदेश / आशीर्वाद (वैकल्पिक)', en: 'Blessings / Message (Optional)' },
      messagePlaceholder: {
        hi: 'मानसी एवं सौरभ के लिए आपका प्यार भरा संदेश...',
        en: 'Write a warm note for Mansi & Sourabh...',
      },
      submitBtn: { hi: 'व्हाट्सएप पर भेजें', en: 'Confirm via WhatsApp' },
      successMsg: {
        hi: 'धन्यवाद! व्हाट्सएप खुल रहा है — आपके आगमन की प्रतीक्षा रहेगी।',
        en: 'Thank you! Opening WhatsApp — we eagerly await your presence.',
      },
    },
  },

  /** Editorial Burgundy Velvet Final Version Extra Copy (English-first, demo placeholders) */
  editorial: {
    heroSubtitle: 'December 11, 2026 · Jaswantgarh, Rajasthan',
    welcomeScript: 'Welcome',
    welcomeLead:
      'Together with our families, we joyfully invite you to witness and celebrate the beginning of our forever.',
    welcomeBody:
      'Surrounded by the warmth of heritage, timeless traditions, and the people we cherish most, we look forward to sharing laughter, sacred vows, and unforgettable evenings with you.',
    welcomeSignature: 'With love, Mansi & Sourabh',
    portraitCaption: 'Together in grace, forever in love',
    countdownHeading: 'The Celebration Begins',
    venueHeading: 'The Venue',
    venueName: 'Rajmahal Heritage Courtyard',
    venueAddress: 'Main Palace Road, Jaswantgarh, Nagaur, Rajasthan 341304',
    venueMapUrl: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
    detailsHeading: 'The Details',
    stayWithUs: {
      title: 'Stay With Us',
      body: 'Curated heritage rooms and royal suites have been reserved for our out-of-town guests at Rajmahal Heritage Resort & nearby partner havelis. Please share your arrival schedule in the RSVP.',
      buttonLabel: 'Explore Location',
      url: 'https://maps.google.com/?q=Jaswantgarh,Rajasthan',
    },
    faqs: [
      {
        q: 'What time should guests arrive?',
        a: 'Welcome refreshments begin 30 minutes before each ceremony. For the main wedding procession, we kindly encourage guests to arrive by 6:00 PM.',
      },
      {
        q: 'Are traditional vegetarian meals served?',
        a: 'Yes — all wedding feasts are crafted with pure vegetarian and Jain culinary traditions, featuring dedicated Jain counters across every celebration.',
      },
      {
        q: 'Will shuttle transport be arranged?',
        a: 'Complimentary vintage shuttles will operate continuously between partner hotels and the main courtyard throughout both days.',
      },
    ],
    blessingsNote: {
      heading: 'A Little Something Extra',
      subheading: 'Your Presence Is Our Greatest Gift',
      body: 'Having our loved ones gathered together under the winter skies of Rajasthan means the world to us. Your warm blessings, prayers, and joyful presence are truly all we ask for.',
    },
    dressCode: {
      heading: 'Dress Code',
      tagline: 'Soft · Royal · Timeless',
      men: 'Men: Black, Ivory or Champagne Bandhgala & Tailored Suits',
      women: 'Women: Royal Burgundy, Antique Gold, Blush & Ivory Ethnic Couture',
      swatches: [
        { name: 'Deep Burgundy', hex: '#4a0d1f' },
        { name: 'Royal Wine', hex: '#6e1934' },
        { name: 'Champagne', hex: '#e5d4b7' },
        { name: 'Warm Ivory', hex: '#f8f2e6' },
        { name: 'Antique Gold', hex: '#c8a15a' },
      ],
    },
    rsvpEnvelope: {
      heading: 'Confirm Your Attendance',
      note: 'Kindly respond by November 25, 2026 so we may welcome your family with every comfort.',
      cta: 'Click to open RSVP',
    },
  },

  /** Footer */
  footer: {
    closingLine: {
      hi: 'पधारो सा! आपके स्नेहिल आगमन से यह उत्सव धन्य होगा।',
      en: 'Your presence and blessings will make this celebration truly complete.',
    },
    replaySealBtn: {
      hi: 'मोहर पुनः देखें',
      en: 'Replay Seal Opening',
    },
    madeWith: {
      hi: 'स्नेह एवं श्रद्धा सहित निर्मित · मानसी संग सौरभ',
      en: 'Crafted with love & reverence · Mansi weds Sourabh',
    },
  },
};
