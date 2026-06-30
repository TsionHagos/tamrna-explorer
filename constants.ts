
import { DateSpecies, Farm, QuizQuestion } from './types';

export const DATE_VARIETIES: DateSpecies[] = [
  {
    id: 'khalas',
    name: 'Khalas',
    arabicName: 'خلاص',
    description: 'The "King of Dates", famous for its premium quality and caramel-like sweetness.',
    origin: 'Al Ahsa region, widely cultivated across Al Ain and Abu Dhabi.',
    nutrition: { calories: '280 kcal', fiber: '7g', sugar: '63g', potassium: '650mg' },
    recipes: ['Date Maamoul', 'Date Shakes', 'Stuffed with Almonds'],
    history: 'Historically served to royal guests in the UAE, symbolising hospitality.',
    image: 'https://i.ibb.co/bjWKFcmh/Khalas-date.png',
    characteristics: {
      taste: 'Deep butterscotch and intense caramel with a smooth honey finish.',
      tree: 'Medium-sized trunk with dense, arching fronds of a dark green hue.',
      environment: 'Flourishes in low humidity and can tolerate high soil salinity found in UAE oases.',
      texture: 'Buttery, soft, and moist with skin that melts into the flesh.'
    },
    avatarChar: {
      emoji: '👑',
      title: 'The Royal Caramel',
      image: require('./assets/avatars/khalas.png')
    }
  },
  {
    id: 'barhi',
    name: 'Barhi',
    arabicName: 'برحي',
    description: 'Yellow and crunchy when fresh (Khalal stage), turning soft and honey-like when ripe.',
    origin: 'Common in northern emirates like Ras Al Khaimah.',
    nutrition: { calories: '275 kcal', fiber: '6g', sugar: '60g', potassium: '600mg' },
    recipes: ['Fresh Fruit Platters', 'Date Syrup', 'Salads'],
    history: 'Introduced to the UAE decades ago, it thrives in the hot coastal climate.',
    image: 'https://i.ibb.co/ZRXXKPxg/Barhi-date.png',
    characteristics: {
      taste: 'Sweet and fresh like sugar cane when yellow, honey-syrup when brown.',
      tree: 'Heavy-set trunk with exceptionally long, sweeping fronds.',
      environment: 'Prefers deep, well-drained sandy loam and high summer temperatures.',
      texture: 'Crisp and apple-like in youth, creamy and thin-skinned when mature.'
    },
    avatarChar: {
      emoji: '🌞',
      title: 'The Golden Shapeshifter',
      image: require('./assets/avatars/barhi.png')
    }
  },
  {
    id: 'medjool',
    name: 'Medjool',
    arabicName: 'مجدول',
    description: 'The largest variety, known for its moist, meaty texture and rich flavor.',
    origin: 'Cultivated in modern farms across Liwa Oasis.',
    nutrition: { calories: '290 kcal', fiber: '8g', sugar: '65g', potassium: '700mg' },
    recipes: ['Stuffed Medjool', 'Date Brownies', 'Energy Balls'],
    history: 'Known as the "Diamond of Dates", it has become a staple of luxury gifting in Dubai.',
    image: 'https://i.ibb.co/39b7xyxn/Medjool-date.png',
    characteristics: {
      taste: 'Rich, deep maple flavor with subtle notes of cinnamon.',
      tree: 'Tall, imposing silhouette with widely spaced fronds.',
      environment: 'Needs precise irrigation and absolute desert heat for its large fruit size.',
      texture: 'Succulent, meaty, and tender with a wrinkled but soft skin.'
    },
    avatarChar: {
      emoji: '💎',
      title: 'The Diamond Giant',
      image: require('./assets/avatars/medjool.png')
    }
  },
  {
    id: 'fard',
    name: 'Fard',
    arabicName: 'فرض',
    description: 'Deep dark brown with a small seed and a unique sweet-bitter balance.',
    origin: 'Deeply rooted in the Liwa and Al Ain traditional agriculture.',
    nutrition: { calories: '270 kcal', fiber: '9g', sugar: '58g', potassium: '620mg' },
    recipes: ['Traditional Coffee Accompaniment', 'Date Paste'],
    history: 'One of the oldest documented varieties in the region, highly resistant to heat.',
    image: 'https://i.ibb.co/zT3q8Mdm/Fard-date.png',
    characteristics: {
      taste: 'Complex sweetness with a dry, slightly tannic finish.',
      tree: 'Sturdy and extremely resilient, often used as windbreaks.',
      environment: 'Thrives in the harshest desert conditions with minimal water.',
      texture: 'Firm and semi-dry, perfect for long-term preservation.'
    },
    avatarChar: {
      emoji: '🛡️',
      title: 'The Ancient Survivor',
      image: require('./assets/avatars/fard.png')
    }
  },
  {
    id: 'lulu',
    name: 'Lulu',
    arabicName: 'لولو',
    description: 'Round, dark, and exceptionally juicy. Named "Pearl" for its shape.',
    origin: 'Sharjah and Fujairah coastal plains.',
    nutrition: { calories: '285 kcal', fiber: '7.5g', sugar: '62g', potassium: '640mg' },
    recipes: ['Healthy Snack', 'Smoothie Base'],
    history: 'Favored by locals for its ease of consumption and natural energy boost.',
    image: 'https://i.ibb.co/ZR7sQNgd/Lulu-date.png',
    characteristics: {
      taste: 'Mildly sweet with refreshing floral undertones.',
      tree: 'Graceful, more compact tree suited for coastal winds.',
      environment: 'Prefers slightly more humid air found near the Gulf of Oman.',
      texture: 'Chewy and round with a distinct, glossy dark skin.'
    },
    avatarChar: {
      emoji: '🌊',
      title: 'The Coastal Pearl',
      image: require('./assets/avatars/lulu.png')
    }
  }
];

export const FARMS: Farm[] = [
  {
    id: 'f1',
    name: 'Al Ain Oasis Heritage Farm',
    emirate: 'Abu Dhabi',
    distance: 12.5,
    coordinates: { lat: 24.2189, lng: 55.7697 },
    image: 'https://images.unsplash.com/photo-1596515134852-75d84651703c?auto=format&fit=crop&q=80&w=600',
    availability: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM']
  },
  {
    id: 'f2',
    name: 'The Date Palm Estate',
    emirate: 'Dubai',
    distance: 35.2,
    coordinates: { lat: 25.0700, lng: 55.4500 },
    image: 'https://images.unsplash.com/photo-1528825831115-b581a1ef9867?auto=format&fit=crop&q=80&w=600',
    availability: ['10:00 AM', '01:00 PM', '03:00 PM']
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "What flavor draws you in most?",
    options: [
      { text: "Rich caramel & butterscotch", value: "khalas" },
      { text: "Deep maple with a hint of spice", value: "medjool" },
      { text: "Fresh, crisp, and light sweetness", value: "barhi" }
    ]
  },
  {
    id: 2,
    text: "How do you handle a tough challenge?",
    options: [
      { text: "I endure it quietly — I'm built to last", value: "fard" },
      { text: "I adapt — I can change my whole approach", value: "barhi" },
      { text: "I take charge — people look to me for leadership", value: "khalas" }
    ]
  },
  {
    id: 3,
    text: "Where would you feel most at home?",
    options: [
      { text: "A grand palace in the heart of the desert", value: "medjool" },
      { text: "A peaceful coastal village by the sea", value: "lulu" },
      { text: "A remote oasis with ancient palm trees", value: "fard" }
    ]
  }
];
