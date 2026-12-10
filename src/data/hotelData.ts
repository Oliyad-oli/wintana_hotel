import { Room, Experience, DiningItem } from '../types';

export const hotelExteriorImage = '/images/hotel/unnamed.webp';
export const hotelFrontImage = '/images/hotel/front.jpg';
export const hotelTerraceImage = '/images/hotel/winta-hotel.jpg';
export const restaurantImage = '/images/hotel/images-2.jpeg';
export const cafeBalconyImage = '/images/hotel/images-5.jpeg';
export const balconyViewImage = '/images/hotel/images-4.jpeg';
export const hararNightGateImage = '/images/hotel/images-3.jpeg';
export const bathroomImage = '/images/hotel/unnamed-2.webp';
export const singleRoomImage = '/images/hotel/images-1.jpeg';
export const doubleRoomImage = '/images/hotel/unnamed-1.webp';
export const familyRoomImage = '/images/hotel/images.jpeg';

export const galleryImages = [
  { src: hotelExteriorImage, captionKey: 'gallery.exterior' },
  { src: hotelFrontImage, captionKey: 'gallery.front' },
  { src: restaurantImage, captionKey: 'gallery.restaurant' },
  { src: hotelTerraceImage, captionKey: 'gallery.terrace' },
  { src: balconyViewImage, captionKey: 'gallery.balcony' },
  { src: cafeBalconyImage, captionKey: 'gallery.facade' },
  { src: doubleRoomImage, captionKey: 'gallery.doubleRoom' },
  { src: familyRoomImage, captionKey: 'gallery.familyRoom' },
  { src: singleRoomImage, captionKey: 'gallery.singleRoom' },
  { src: bathroomImage, captionKey: 'gallery.bathroom' },
  { src: hararNightGateImage, captionKey: 'gallery.hararNight' },
];

export const roomsData: Room[] = [
  {
    id: 'single-room',
    slug: 'single-room',
    name: {
      en: 'Classic Single Room',
      om: 'Kutaa Qeenxee',
      am: 'ነጠላ ክፍል',
    },
    category: {
      en: 'Solo & Business',
      om: 'Kophaa & Daldala',
      am: 'ለብቻና ለሥራ ተጓዦች',
    },
    tagline: {
      en: 'A quiet, welcoming private room tailored for solo travelers and business guests.',
      om: 'Imaltoota qophaaf ykn hojjettootaaf boqonnaa qulqulluu fi amansiisaa.',
      am: 'ለብቻ ለሚጓዙ ወይም ለሥራ ጉዳይ ለመጡ ምቹና የተረጋጋ የግል ማረፊያ።',
    },
    description: {
      en: 'Relax in a peaceful private room featuring fresh linens, a dedicated work desk, wardrobe, satellite TV, and an ensuite tiled bathroom with hot running water.',
      om: 'Kutaa dhuunfaa qabbanaawaa, siree qeenxee mijataa, minjaala hojii, saanduqa uffataa, fi mana fincaanii bishaan hoo\'aa qabu.',
      am: 'ጸጥ ያለና የተሟላ የግል ክፍል፤ ንጹሕ አልጋ፣ የሥራ ጠረጴዛ፣ የልብስ ማስቀመጫ እና ትኩስ ውኃ ያለው የግል መታጠቢያ ቤት ያካተተ።',
    },
    longDescription: {
      en: 'Our Classic Single Room provides a restful haven after a full day exploring Harar. Designed for quiet comfort and convenience, it features a plush bed, dresser table, wardrobe, satellite television, mini-refrigerator, bottled drinking water, and a clean private shower room with hot water.',
      om: 'Kutaan Qeenxee Hoteela Wiintaa boqonnaa qulqulluu fi mijataa kenna. Erga magaalaa Harar daawwattanii booda nageenyaan boqochuuf minjaala, televijiinii, firiijii xiqqaa, bishaan qaruuraa fi mana dhiqannaa bishaan hoo\'aa qaba.',
      am: 'በዊንታ ሆቴል ያለው ነጠላ ክፍል ቀኑን ሙሉ ሐረርን ከጎበኙ በኋላ በተረጋጋ ሁኔታ እረፍት የሚያገኙበት ነው። ምቹ አልጋ፣ የልብስ ቁም ሣጥን፣ ሳተላይት ቴሌቪዥን፣ አነስተኛ ማቀዝቀዣ፣ የታሸገ ውኃ እና ትኩስ ውኃ ያለው ንጹሕ የግል መታጠቢያ ቤት አለው።',
    },
    image: singleRoomImage,
    gallery: [
      singleRoomImage,
      bathroomImage,
      balconyViewImage,
    ],
    bedType: {
      en: '1 Comfortable Bed',
      om: 'Siree Mijataa 1',
      am: '1 ምቹ አልጋ',
    },
    capacity: {
      en: '1–2 Guests',
      om: 'Keessummaa 1–2',
      am: '1–2 እንግዶች',
    },
    size: '18 m²',
    hasBalcony: false,
    amenities: [
      { key: 'bath', label: { en: 'Private Bathroom', om: 'Mana Fincaan Dhuunfaa', am: 'የግል መታጠቢያ ቤት' }, icon: 'Bath' },
      { key: 'hotWater', label: { en: 'Hot Running Water', om: 'Bishaan Hoo\'aa', am: 'ትኩስ የቧንቧ ውኃ' }, icon: 'Flame' },
      { key: 'wifi', label: { en: 'Complimentary Wi-Fi', om: 'Wi-Fi Tolaa', am: 'ነፃ ዋይ-ፋይ' }, icon: 'Wifi' },
      { key: 'tv', label: { en: 'Satellite TV', om: 'Televijiinii Saatalaayitii', am: 'የሳተላይት ቴሌቪዥን' }, icon: 'Tv' },
      { key: 'fridge', label: { en: 'Mini-Refrigerator', om: 'Firiijii Xiqqaa', am: 'አነስተኛ ማቀዝቀዣ' }, icon: 'Refrigerator' },
      { key: 'desk', label: { en: 'Work Desk & Mirror', om: 'Minjaala & Daawwitii', am: 'የሥራ ጠረጴዛ' }, icon: 'Laptop' },
      { key: 'water', label: { en: 'Bottled Water', om: 'Bishaan Qaruuraa', am: 'የታሸገ የመጠጥ ውኃ' }, icon: 'Droplets' },
      { key: 'slippers', label: { en: 'Guest Slippers', om: 'Kophee Manaa', am: 'የእንግዳ ጫማ' }, icon: 'Footprints' },
    ],
    priceNote: {
      en: 'Contact reception for current rates',
      om: 'Gatii yeroo ammaa beekuuf hoteelicha qunnamaa',
      am: 'ወቅታዊ ዋጋን ለማወቅ ሆቴሉን ያነጋግሩ',
    },
  },
  {
    id: 'double-room',
    slug: 'double-room',
    name: {
      en: 'Double & Twin Balcony Room',
      om: 'Kutaa Lamee Balconii Qabu',
      am: 'ድርብ ክፍል ከበረንዳ ጋር',
    },
    category: {
      en: 'Couples & Scenic Comfort',
      om: 'Hiriyootaa & Ilaalcha Gaarii',
      am: 'ለጥንዶችና ውብ እይታ ላለው ቆይታ',
    },
    tagline: {
      en: 'Warmly furnished twin and double accommodation with access to fresh Harar breezes.',
      om: 'Kutaa bal\'aa sireewwan qulqulluu fi balconii qilleensa Harar ilaallatu qabu.',
      am: 'ንጹሕ አልጋዎችና የሐረርን አየር የሚቀበል በረንዳ ያለው ምቹና ብሩህ ክፍል።',
    },
    description: {
      en: 'Bright, inviting rooms adorned with warm gold drapes, twin or double bedding, private balcony access overlooking green town vistas, and an ensuite shower room.',
      om: 'Kutaa ifa uumamaa fi golgaa warqee bareedaan miidhage, siree lamee mijataa, balconii ilaalcha magaalaa qabu, fi mana dhiqannaa bishaan hoo\'aa.',
      am: 'በወርቃማ መጋረጃዎች ያጌጠ ብሩህ ክፍል፤ ድርብ ወይም መንታ አልጋዎች፣ ወደ ከተማውና ወደ አረንጓዴ እይታ የሚያይ በረንዳ እንዲሁም የግል መታጠቢያ ቤት አለው።',
    },
    longDescription: {
      en: 'Enjoy peaceful mornings overlooking the lush trees and rooftops of Harar from our signature upper-floor rooms. Dressed with warm golden draperies, soft patterned linens, fresh towels, satellite TV, and an immaculate private bathroom with a glass walk-in shower.',
      om: 'Ganama qilleensa qulqulluu fi bosona magariisa Harar balconii keessaniirraa daawwachaa boqodhaa. Uffata siree qulqulluu, fooxaa, televijiinii fi mana dhiqannaa ammayyaa of keessaa qaba.',
      am: 'ከላይኛው ፎቅ ክፍሎቻችን ሆነው የሐረርን አረንጓዴ ዛፎችና ውብ ገጽታ እየተመለከቱ ጸጥ ያለ ማለዳ ያሳልፉ። በንጹሕ አልጋ ልብስ፣ ፎጣዎች፣ ሳተላይት ቴሌቪዥንና በዘመናዊ የመስታወት መታጠቢያ ቤት የተደራጀ ነው።',
    },
    image: doubleRoomImage,
    gallery: [
      doubleRoomImage,
      balconyViewImage,
      bathroomImage,
    ],
    bedType: {
      en: 'Queen or Twin Beds',
      om: 'Siree Guddaa ykn Lamee',
      am: 'ኩዊን ወይም መንታ አልጋዎች',
    },
    capacity: {
      en: '2 Guests',
      om: 'Keessummoota 2',
      am: '2 እንግዶች',
    },
    size: '26 m²',
    hasBalcony: true,
    amenities: [
      { key: 'balcony', label: { en: 'Balcony Access', om: 'Balconii Dhuunfaa', am: 'የበረንዳ እይታ' }, icon: 'Compass' },
      { key: 'bath', label: { en: 'Ensuite Bathroom', om: 'Mana Fincaan Dhuunfaa', am: 'የግል መታጠቢያ ቤት' }, icon: 'Bath' },
      { key: 'hotWater', label: { en: 'Hot Running Water', om: 'Bishaan Hoo\'aa', am: 'ትኩስ የቧንቧ ውኃ' }, icon: 'Flame' },
      { key: 'wifi', label: { en: 'Complimentary Wi-Fi', om: 'Wi-Fi Tolaa', am: 'ነፃ ዋይ-ፋይ' }, icon: 'Wifi' },
      { key: 'tv', label: { en: 'Satellite TV', om: 'Televijiinii Saatalaayitii', am: 'የሳተላይት ቴሌቪዥን' }, icon: 'Tv' },
      { key: 'fridge', label: { en: 'Mini-Refrigerator', om: 'Firiijii Xiqqaa', am: 'አነስተኛ ማቀዝቀዣ' }, icon: 'Refrigerator' },
      { key: 'water', label: { en: 'Bottled Water', om: 'Bishaan Qaruuraa', am: 'የታሸገ የመጠጥ ውኃ' }, icon: 'Droplets' },
      { key: 'slippers', label: { en: 'Guest Slippers', om: 'Kophee Manaa', am: 'የእንግዳ ጫማ' }, icon: 'Footprints' },
    ],
    priceNote: {
      en: 'Contact reception for current rates',
      om: 'Gatii yeroo ammaa beekuuf hoteelicha qunnamaa',
      am: 'ወቅታዊ ዋጋን ለማወቅ ሆቴሉን ያነጋግሩ',
    },
  },
  {
    id: 'family-room',
    slug: 'family-room',
    name: {
      en: 'Spacious Family Room',
      om: 'Kutaa Maatii Bal\'aa',
      am: 'ሰፊ የቤተሰብ ክፍል',
    },
    category: {
      en: 'Families & Friends',
      om: 'Maatii & Hiriyoota',
      am: 'ለቤተሰብና ለጓደኛሞች',
    },
    tagline: {
      en: 'Generous, sunlight-filled accommodation designed for families and companions traveling together.',
      om: 'Kutaa bal\'aa ifa uumamaan guutame, maatiidhaan ykn waliin kan imalaniif mijataa.',
      am: 'በተፈጥሮ ብርሃን የተሞላ፤ ለቤተሰብና አብረው ለሚጓዙ የተዘጋጀ ሰፊና ምቹ ክፍል።',
    },
    description: {
      en: 'Spacious multi-bed layout accented with warm woven rugs, dual windows with full-length curtains, fresh towels, bedside nightstand, and a modern private bathroom.',
      om: 'Kutaa bal\'aa sireewwan hedduu qabu, firaasha bareedaa, foddaa bal\'aa, fooxaa qulqulluu fi mana dhiqannaa dhuunfaa qaba.',
      am: 'ሰፊ የክፍል ስፋት፣ የባህላዊ ምንጣፍ ውበት፣ ሁለት ትላልቅ መስኮቶች፣ ንጹሕ ፎጣዎችና ዘመናዊ የግል መታጠቢያ ቤት ያለው ምቹ ማረፊያ።',
    },
    longDescription: {
      en: 'Make lasting memories in Harar while staying together in comfort. Our Spacious Family Room offers ample floor space, traditional woven carpets, bright natural light from two sides, warm blankets, and direct access to Winta Café & Restaurant.',
      om: 'Maatii keessan waliin Harar keessatti yeroo gammachuu dabarsaa. Kutaan Maatii kun bal\'ina ga\'aa, firaasha aadaa, ifa uumamaa fi gara mana nyaataa fi kaaffee keenyaatti dhiyeenya qaba.',
      am: 'ከቤተሰብዎ ጋር በሐረር በሚያሳልፉት ጊዜ ሁሉም ሰው በምቾት አብሮ የሚያርፍበት ሰፊ ክፍል ነው። የባህላዊ ምንጣፍ፣ ከሁለት አቅጣጫ የሚገባ በቂ የቀን ብርሃን እና ወደ ዊንታ ካፌና ሬስቶራንት ቅርብ መገኛ አለው።',
    },
    image: familyRoomImage,
    gallery: [
      familyRoomImage,
      bathroomImage,
      balconyViewImage,
    ],
    bedType: {
      en: 'Multiple Beds',
      om: 'Sireewwan Hedduu',
      am: 'ባለብዙ አልጋዎች',
    },
    capacity: {
      en: '3–4 Guests',
      om: 'Keessummoota 3–4',
      am: '3–4 እንግዶች',
    },
    size: '34 m²',
    hasBalcony: false,
    amenities: [
      { key: 'bath', label: { en: 'Private Bathroom', om: 'Mana Fincaan Dhuunfaa', am: 'የግል መታጠቢያ ቤት' }, icon: 'Bath' },
      { key: 'hotWater', label: { en: 'Hot Running Water', om: 'Bishaan Hoo\'aa', am: 'ትኩስ የቧንቧ ውኃ' }, icon: 'Flame' },
      { key: 'wifi', label: { en: 'Complimentary Wi-Fi', om: 'Wi-Fi Tolaa', am: 'ነፃ ዋይ-ፋይ' }, icon: 'Wifi' },
      { key: 'tv', label: { en: 'Satellite TV', om: 'Televijiinii Saatalaayitii', am: 'የሳተላይት ቴሌቪዥን' }, icon: 'Tv' },
      { key: 'fridge', label: { en: 'Mini-Refrigerator', om: 'Firiijii Xiqqaa', am: 'አነስተኛ ማቀዝቀዣ' }, icon: 'Refrigerator' },
      { key: 'water', label: { en: 'Bottled Water', om: 'Bishaan Qaruuraa', am: 'የታሸገ የመጠጥ ውኃ' }, icon: 'Droplets' },
      { key: 'wardrobe', label: { en: 'Wardrobe Storage', om: 'Saanduqa Uffataa', am: 'ሰፊ የልብስ ቁም ሣጥን' }, icon: 'Archive' },
      { key: 'slippers', label: { en: 'Guest Slippers', om: 'Kophee Manaa', am: 'የእንግዳ ጫማዎች' }, icon: 'Footprints' },
    ],
    priceNote: {
      en: 'Contact reception for current rates',
      om: 'Gatii yeroo ammaa beekuuf hoteelicha qunnamaa',
      am: 'ወቅታዊ ዋጋን ለማወቅ ሆቴሉን ያነጋግሩ',
    },
  },
];

export const experiencesData: Experience[] = [
  {
    id: 'harar-jugol-heritage',
    title: {
      en: 'Historic Harar Jugol & The 5 Ancient Gates',
      om: 'Harar Jugol Seena-qabeessaa & Balbaloota 5n',
      am: 'ታሪካዊቷ የሐረር ጁጎልና 5ቱ ጥንታዊ በሮች',
    },
    category: {
      en: 'UNESCO World Heritage',
      om: 'Dhaala Addunyaa UNESCO',
      am: 'የዩኔስኮ የዓለም ቅርስ',
    },
    duration: {
      en: 'Half Day / Full Day Walking Tour',
      om: 'Imala Guyyaa Walakkaa / Guutuu',
      am: 'የግማሽ ቀን ወይም ሙሉ ቀን የእግር ጉዞ',
    },
    description: {
      en: 'Step through the illuminated historic gates into a living labyrinth of 368 narrow alleys, 82 historic mosques, colorful markets, and distinctive Harari townhouse architecture.',
      om: 'Balbaloota seenaa keessan dabruun daandii dhiphoo 368, masjiidota 82, gabaa aadaa fi manneen Harar adda ta\'an daawwadhaa.',
      am: 'በጥንታዊው የግንብ በር በኩል በመግባት 368 ጠባብ የመንደር መንገዶችን፣ 82 ታሪካዊ መስጊዶችን፣ ደማቅ ገበያዎችንና የባህላዊ የሐረሪ ቤቶችን ልዩ አሠራር ይጎብኙ።',
    },
    highlights: [
      { en: 'UNESCO registered historic walled city', om: 'Magaalaa seenaa dallaa qabdu UNESCO\'n beekamte', am: 'በዩኔስኮ የተመዘገበችው ታሪካዊቷ የግንብ ከተማ' },
      { en: 'Ras Mekonnen Statue & Shoa Gate just 2.7 km away', om: 'Fakkiirraa Raas Mokonnon irraa km 2.7 qofa', am: 'ከራስ መኮንን ሐውልትና ከሸዋ በር በ2.7 ኪ.ሜ ርቀት ላይ' },
      { en: 'Vibrant spice markets and cultural heritage homes', om: 'Gabaa urgooftuu fi manneen aadaa Harar', am: 'የቅመማ ቅመም ገበያዎችና ባህላዊ የሐረሪ ቤቶች' },
    ],
    image: hararNightGateImage,
    coordinationType: 'hotel_coordinated',
    coordinationNote: {
      en: 'Our reception team is happy to connect guests with experienced local Harari guides.',
      om: 'Keessummeessitoonni keenya qajeelchitoota dhalattoota Harar ta\'an wajjin isin wal qunnamsiisu.',
      am: 'የሆቴላችን መስተንግዶ ክፍል እንግዶችን ልምድ ካላቸው የሐረር አስጎብኚዎች ጋር በደስታ ያገናኛል።',
    },
  },
  {
    id: 'hyena-feeding-ritual',
    title: {
      en: 'The Traditional Night Hyena Feeding Ritual',
      om: 'Sirna Waraabessa Nyaachisuu Halkanii',
      am: 'የባህላዊው የሌሊት ጅብ መመገብ ሥነ-ሥርዓት',
    },
    category: {
      en: 'Living Cultural Tradition',
      om: 'Muuxannoo Aadaa Addaa',
      am: 'ልዩ የባህል ትውፊት',
    },
    duration: {
      en: 'Evening Excursion',
      om: 'Imala Galgalaa',
      am: 'የምሽት ጉብኝት',
    },
    description: {
      en: 'Witness the famous Harari tradition outside the ancient city walls, where local "Hyena Men" call wild spotted hyenas by name and hand-feed them in peace after dusk.',
      om: 'Dallaa alaatti aadaa addunyaarratti beekamu, abbootiin aadaa waraabessota maqaan waamuun harkaan nyaachisan ijaan argaa.',
      am: 'ከጥንታዊው ግንብ ውጪ በዓለም አቀፍ ደረጃ የሚታወቀውን ልዩ ትውፊት ይመልከቱ፤ የጅብ አባቶች የዱር ጅቦችን በየስማቸው እየጠሩ በሰላም የሚመግቡበት አስደናቂ ትዕይንት።',
    },
    highlights: [
      { en: 'Generational symbol of peaceful coexistence', om: 'Aadaa nagaan waliin jiraachuu dhalootaa dhalootatti darbe', am: 'የትውልድ ተሻጋሪ የሰላማዊ አብሮ መኖር ትውፊት' },
      { en: 'Held nightly outside the historic Jugol gates', om: 'Galgala hunda balbala Jugol alatti geggeeffama', am: 'በየምሽቱ ከጁጎል በሮች ውጪ የሚከናወን' },
      { en: 'Easy evening transport arranged from our front desk', om: 'Geejjibni galgalaa hoteela keenyaan mijeeffama', am: 'ከሆቴላችን የምሽት ትራንስፖርት በቀላሉ ይመቻቻል' },
    ],
    image: balconyViewImage,
    coordinationType: 'hotel_coordinated',
    coordinationNote: {
      en: 'Ask our front desk to assist with trusted local transport and viewing timing.',
      om: 'Geejjiba amanamaa fi sa\'aatii sirna kanaaf hojjettoota keenya gaafadhaa.',
      am: 'ለአስተማማኝ የጉዞ ትራንስፖርትና የሰዓት መረጃ የመስተንግዶ ክፍላችንን ይጠይቁ።',
    },
  },
  {
    id: 'winta-courtyard-relaxation',
    title: {
      en: 'Garden Terrace & Scenic Town Views',
      om: 'Iddoo Boqonnaa Alaa & Ilaalcha Magaalaa',
      am: 'የአትክልት ስፍራና ውብ የከተማ እይታ',
    },
    category: {
      en: 'On-Site Relaxation',
      om: 'Boqonnaa Hoteela Keessaa',
      am: 'በሆቴሉ ግቢ ውስጥ እረፍት',
    },
    duration: {
      en: 'Morning & Afternoon Leisure',
      om: 'Boqonnaa Ganamaa & Waaree Booda',
      am: 'በማለዳና ከሰዓት በኋላ',
    },
    description: {
      en: 'Unwind in our serene outdoor courtyard seating or step onto the upper-floor balconies to enjoy fresh highland air, greenery, and views across Harar’s New Town.',
      om: 'Iddoo taa\'umsaa alaa qabbanaawaa keessa taa\'aa ykn balconii irraa qilleensa qulqulluu fi magariisa magaalaa daawwadhaa.',
      am: 'በሰላማዊው የግቢ መዝናኛ ቦታችን ወይም በላይኛው ፎቅ በረንዳዎች ላይ ተቀምጠው ንጹሕ አየርና የአዲስ ከተማን አረንጓዴ ገጽታ እያዩ እረፍት ያድርጉ።',
    },
    highlights: [
      { en: 'Peaceful open-air stone terrace seating', om: 'Teessuma alaa qabbanaawaa fi qulqulluu', am: 'ጸጥ ያለ የውጭ የድንጋይ መቀመጫ ስፍራ' },
      { en: 'Panoramic views from upper floor balconies', om: 'Ilaalcha bal\'aa balconii irraa argamu', am: 'ከላይኛው ፎቅ በረንዳዎች የሚታይ ሰፊ እይታ' },
      { en: 'Fresh Ethiopian coffee served right to your table', om: 'Buna haaraa minjaala keessanitti dhiyaatu', am: 'ትኩስ የኢትዮጵያ ቡና ወደ መቀመጫዎ ይቀርባል' },
    ],
    image: hotelTerraceImage,
    coordinationType: 'hotel_coordinated',
    coordinationNote: {
      en: 'Included for all Winta Hotel staying guests and Café visitors.',
      om: 'Keessummoota Hoteela Wiintaa fi mana kaaffee hundumaaf banaadha.',
      am: 'ለሁሉም የዊንታ ሆቴል እንግዶችና የካፌ ጎብኚዎች ክፍት ነው።',
    },
  },
  {
    id: 'babile-valley-marvels',
    title: {
      en: 'Babile Day Excursion & Airport Transfers',
      om: 'Imala Baabilee & Geejjiba Buufata Xiyyaaraa',
      am: 'የባቢሌ የአንድ ቀን ጉዞና የአየር ማረፊያ ትራንስፖርት',
    },
    category: {
      en: 'Regional Excursions',
      om: 'Imala Naannoo Harar',
      am: 'የአካባቢው የጉብኝት ጉዞዎች',
    },
    duration: {
      en: 'Flexible Scheduling',
      om: 'Sagantaa Mijataa',
      am: 'በእንግዶች ምርጫ የሚዘጋጅ',
    },
    description: {
      en: 'Explore the balancing rock formations of Dakata Valley and Babile’s traditional livestock market, or arrange comfortable private transfers to and from Dire Dawa Airport.',
      om: 'Dhagoota dinqisiisoo Dakata Valley fi gabaa Baabilee daawwadhaa, akkasumas geejjiba buufata xiyyaaraa Dirree Dhawaa mijeeffadhaa.',
      am: 'በዳካታ ሸለቆ የሚገኙትን ተደራራቢ የተፈጥሮ ድንጋዮችና የባቢሌን ባህላዊ ገበያ ይጎብኙ፤ ወይም ከድሬዳዋ አየር ማረፊያ ወደ ሆቴሉ የሚያደርስ ምቹ ትራንስፖርት ያመቻቹ።',
    },
    highlights: [
      { en: 'Natural balanced granite rock formations in Babile', om: 'Dhagoota uumamaa walirra taa\'an Baabileetti', am: 'በባቢሌ የሚገኙ አስደናቂ የተፈጥሮ ድንጋዮች' },
      { en: 'Colorful market days in eastern Ethiopia', om: 'Gabaa aadaa baha Itoophiyaa beekamaa', am: 'ደማቅ የምሥራቅ ኢትዮጵያ የገበያ ቀናት' },
      { en: 'Seamless arrival and departure airport pickups', om: 'Buufata xiyyaaraa irraa simannaa salphaa', am: 'ከአየር ማረፊያ ወደ ሆቴል ምቹ የአቀባበል አገልግሎት' },
    ],
    image: hotelFrontImage,
    coordinationType: 'independent_operator',
    coordinationNote: {
      en: 'Arranged with licensed regional drivers and local tour specialists upon advance guest request.',
      om: 'Konkolaachistoota seera-qabeeyyii fi qajeelchitoota naannoo wajjin dursee qindaa\'a.',
      am: 'አስቀድሞ በሚቀርብ ጥያቄ መሠረት ፈቃድ ካላቸው የአካባቢ አሽከርካሪዎችና አስጎብኚዎች ጋር ይመቻቻል።',
    },
  },
];

export const diningItems: DiningItem[] = [
  {
    id: 'd1',
    name: {
      en: 'Ethiopian Traditional Platter & Injera',
      om: 'Nyaata Aadaa Itoophiyaa & Injeeraa',
      am: 'ባህላዊ የኢትዮጵያ ምግብና እንጀራ',
    },
    category: 'ethiopian',
    tag: { en: 'House Specialty', om: 'Addaa Mana Nyaataa', am: 'የቤቱ ልዩ ምርጫ' },
    description: {
      en: 'Freshly prepared injera served with traditional Ethiopian stews, savory beef tibs, and seasoned vegetable sides in our spacious dining room.',
      om: 'Injeeraa haaraa ittoo aadaa, xibsi foonii mi\'aawaa fi kuduraa qophaa\'an waliin mana nyaataa keenya bal\'aa keessatti.',
      am: 'በሰፊው የመመገቢያ አዳራሻችን ውስጥ በትኩስ እንጀራ፣ በባህላዊ ወጥ፣ በጣፋጭ ጥብስና በአትክልት ዓይነቶች የተዘጋጀ ማዕድ።',
    },
    highlight: true,
  },
  {
    id: 'd2',
    name: {
      en: 'Sizzling Beef Tibs & Spiced Specialties',
      om: 'Xibsi Foonii Mi\'aawaa',
      am: 'ጣፋጭ የበሬ ጥብስ',
    },
    category: 'ethiopian',
    tag: { en: 'Guest Favorite', om: 'Kan Jaallatamu', am: 'በእንግዶች ተወዳጅ' },
    description: {
      en: 'Tender pan-seared beef sautéed with onions, fresh herbs, and Ethiopian spices, served hot from the kitchen.',
      om: 'Foon lallaafaa qullubbii fi urgooftuu aadaatiin hojjetamee ho\'inaan dhiyaatu.',
      am: 'ለስላሳ ሥጋ ከሽንኩርት፣ ከቅመማ ቅመምና ከሮዝመሪ ጋር በትኩሱ ተጠብሶ የሚቀርብ።',
    },
  },
  {
    id: 'd3',
    name: {
      en: 'Freshly Baked Pastries & Breads',
      om: 'Daabboo Haaraa & Paastirii',
      am: 'ትኩስ ዳቦና ኬኮች',
    },
    category: 'bakery',
    tag: { en: 'On-Site Bakery', om: 'Mana Daabboo Keenyaa', am: 'የሆቴሉ ዳቦ ቤት' },
    description: {
      en: 'Warm morning rolls, sweet pastries, and freshly baked goods prepared at our Winta Café & Bakery counter.',
      om: 'Daabboo hoo\'aa ganamaa fi paastirii mi\'aawaa kaaffee fi mana daabboo Wiintaa keessatti qophaa\'u.',
      am: 'በዊንታ ካፌና ዳቦ ቤታችን በየቀኑ የሚዘጋጁ ትኩስ ዳቦዎችና ጣፋጭ ኬኮች።',
    },
    highlight: true,
  },
  {
    id: 'd4',
    name: {
      en: 'Ethiopian Coffee & Tea Service',
      om: 'Buna Aadaa & Shaayii',
      am: 'የኢትዮጵያ ቡናና ሻይ',
    },
    category: 'beverage',
    tag: { en: 'Winta Café', om: 'Kaaffee Wiintaa', am: 'ዊንታ ካፌ' },
    description: {
      en: 'Aromatic Ethiopian coffee, spiced tea, and refreshing cold beverages enjoyed indoors or on our sunlit terrace.',
      om: 'Buna urgaawaa Itoophiyaa, shaayii urgooftuu fi dhugaatii qabbanaawaa keessatti ykn alatti.',
      am: 'ጥሩ መዓዛ ያለው የኢትዮጵያ ቡና፣ የቅመም ሻይና ቀዝቃዛ መጠጦች በውስጥም ሆነ በውጭ መቀመጫችን ይቀርባሉ።',
    },
    highlight: true,
  },
  {
    id: 'd5',
    name: {
      en: 'Continental Breakfast & Light Meals',
      om: 'Ciree Ammayyaa & Nyaata Salphaa',
      am: 'ቁርስና ቀላል ምግቦች',
    },
    category: 'continental',
    tag: { en: 'Morning Service', om: 'Tajaajila Ganamaa', am: 'የጠዋት አገልግሎት' },
    description: {
      en: 'Made-to-order eggs, fresh toast from our bakery, seasonal fruits, and continental favorites to start your day.',
      om: 'Hanqaaquu qophaa\'e, daabboo haaraa, fuduraalee fi ciree mijataa guyyaa keessan eegaluuf.',
      am: 'በፍላጎትዎ የሚዘጋጅ እንቁላል፣ ትኩስ ቶስት፣ ወቅታዊ ፍራፍሬዎችና ቀላል የጠዋት ምግቦች።',
    },
  },
];

export const hotelContacts = {
  address: 'Abdulhafiz Kalifa Street (Arategna Road), New Town, Harar, Ethiopia',
  addressDetail: 'Near Total Gas Station roundabout · 2.7 km from Ras Mekonnen Statue',
  phones: [
    { display: '+251 91 574 0050', raw: '+251915740050', primary: true },
    { display: '+251 91 532 1781', raw: '+251915321781', primary: false },
    { display: '+251 25 666 4267', raw: '+251256664267', primary: false },
  ],
  emails: [
    'hilinawondimu@gmail.com',
    'main.wedet@gmail.com',
  ],
  facebook: 'https://www.facebook.com/WintaHotel/',
  whatsapp: 'https://wa.me/251915740050?text=Hello%20Winta%20Hotel%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay%20in%20Harar.',
};
