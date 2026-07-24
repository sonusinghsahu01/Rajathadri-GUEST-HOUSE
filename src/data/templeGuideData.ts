export interface TempleAttraction {
  id: string;
  name: string;
  distanceFromGuestHouse: string;
  walkingTime: string;
  description: string;
  image: string;
  highlights: string[];
  timings?: string;
}

export const TEMPLE_ATTRACTIONS: TempleAttraction[] = [
  {
    id: 'attraction-1',
    name: 'Shri Kshetra Dharmasthala Manjunatheshwara Temple',
    distanceFromGuestHouse: '300 meters',
    walkingTime: '3 - 4 minutes walk',
    description: 'The ancient and revered shrine dedicated to Lord Manjunatha Swamy (Lord Shiva). Millions of devotees visit annually seeking blessings and divine peace.',
    image: '/src/assets/images/dharmasthala_temple_1784868145830.jpg',
    highlights: [
      'Morning Darshan: 6:30 AM to 11:00 AM',
      'Afternoon Darshan: 12:15 PM to 2:30 PM',
      'Evening Darshan & Pooja: 5:00 PM to 8:30 PM',
      'Free Mahaprasada Anna Dana'
    ],
    timings: '6:30 AM - 8:30 PM Daily'
  },
  {
    id: 'attraction-2',
    name: 'Annapoorna Free Dining Hall',
    distanceFromGuestHouse: '350 meters',
    walkingTime: '4 minutes walk',
    description: 'World-renowned mega dining facility serving hot, hygienic, free satvik meals (Anna Prasadam) to tens of thousands of pilgrims every single day.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
    highlights: [
      'Lunch prasadam: 11:00 AM to 2:30 PM',
      'Dinner prasadam: 7:00 PM to 10:00 PM',
      'Fully automated, hygienic steam kitchens',
      'Free for all devotees without discrimination'
    ],
    timings: '11:00 AM - 2:30 PM & 7:00 PM - 10:00 PM'
  },
  {
    id: 'attraction-3',
    name: 'Lord Bahubali Monolithic Statue (Ratnagiri Hill)',
    distanceFromGuestHouse: '1.2 km',
    walkingTime: '12 minutes walk / 3 min auto',
    description: 'A magnificent 39-foot single-stone monolithic statue of Bhagawan Bahubali atop Ratnagiri Hill, surrounded by scenic green Western Ghats hills.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop',
    highlights: [
      'Panoramic 360-degree views of Dharmasthala town',
      'Peaceful Jain pilgrimage site',
      'Lush landscaped gardens and steps',
      'Ideal for morning and sunset walks'
    ],
    timings: '6:00 AM - 6:00 PM'
  },
  {
    id: 'attraction-4',
    name: 'Manjusha Heritage Car & Artifacts Museum',
    distanceFromGuestHouse: '800 meters',
    walkingTime: '8 minutes walk / 2 min auto',
    description: 'An extraordinary museum preserving vintage classic automobiles, ancient temple chariots, swords, cameras, musical instruments, and palm leaf manuscripts.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
    highlights: [
      'Rare collection of vintage royal cars',
      'Centuries-old Indian antique heritage artifacts',
      'Educational for kids and family groups',
      'Entry fee: Nominal ₹10'
    ],
    timings: '10:00 AM - 1:00 PM & 4:30 PM - 7:00 PM'
  },
  {
    id: 'attraction-5',
    name: 'Netravathi River Bathing Ghat',
    distanceFromGuestHouse: '2.5 km',
    walkingTime: '5 minutes drive / auto',
    description: 'The sacred Netravathi River where pilgrims take a holy bath before entering the temple for darshan.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    highlights: [
      'Sacred holy river dip ghat',
      'Changing rooms and steps available',
      'Serene natural river landscape'
    ],
    timings: '5:00 AM - 6:30 PM'
  }
];

export const TEMPLE_DRESS_CODE_RULES = [
  'Men: Traditional Dhoti / Veshti or formal Trousers (Shirts must be removed before entering inner sanctum according to temple custom). Shorts, Bermudas, and sleeveless tops are not allowed.',
  'Women: Sarees, Salwar Kameez, Chudidhar with Dupatta, or traditional dress. Western shorts, jeans, or tight clothing are not permitted.',
  'Footwear: Shoes & slippers must be deposited at the free footwear counters outside the main gopuram.',
  'Mobiles & Cameras: Mobile phones must be switched off or put on silent inside the temple complex.'
];
