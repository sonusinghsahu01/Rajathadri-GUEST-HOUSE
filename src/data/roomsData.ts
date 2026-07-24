import { Room } from '../types';

export const ROOMS_DATA: Room[] = [
  {
    id: 'room-2bed-non-ac',
    title: '2 Bed Non-AC Room',
    category: '2bed',
    acType: 'non-ac',
    pricePerNight: 799,
    originalPrice: 1100,
    guestCapacity: '2 Adults + 1 Child',
    bedType: '1 Double Bed or 2 Single Beds',
    image: '/src/assets/images/regenerated_image_1784890210557.webp',
    description: 'Cozy and hygienic Non-AC room ideal for couples and small family pilgrims visiting Dharmasthala temple. Features comfortable mattresses and 24x7 hot water.',
    features: [
      'Attached Clean Bathroom',
      '24×7 Hot & Cold Water (Geyser)',
      'Comfortable Double Bed',
      'LED TV with Cable Channels',
      'Power Backup',
      'Free Parking'
    ],
    attachedBathroom: true,
    rating: 4.8,
    reviewCount: 312
  },
  {
    id: 'room-2bed-ac',
    title: '2 Bed AC (Hot Air) Room',
    category: '2bed',
    acType: 'ac',
    pricePerNight: 1299,
    originalPrice: 1700,
    guestCapacity: '2 Adults + 1 Child',
    bedType: '1 King/Queen Bed',
    image: '/src/assets/images/regenerated_image_1784890212265.webp',
    description: 'Premium Air-Conditioned room with Hot Air climate control for year-round comfort. Clean linens, quiet atmosphere, and just 300 meters from Shri Kshetra Temple.',
    features: [
      'Split Air Conditioner with Hot Air',
      'Attached Hygienic Bathroom',
      '24×7 Hot Water (Solar & Geyser)',
      'Flat Screen LED TV',
      'Intercom Facility',
      'Complimentary Wi-Fi',
      'Daily Room Housekeeping'
    ],
    attachedBathroom: true,
    popularTag: 'Most Popular for Couples',
    rating: 4.9,
    reviewCount: 480
  },
  {
    id: 'room-3bed-non-ac',
    title: '3 Bed Non-AC Room',
    category: '3bed',
    acType: 'non-ac',
    pricePerNight: 1199,
    originalPrice: 1500,
    guestCapacity: '3 Adults + 1 Child',
    bedType: '1 Double Bed + 1 Single Bed',
    image: '/src/assets/images/regenerated_image_1784890214500.webp',
    description: 'Spacious Non-AC room designed for 3 guests or small families. Well-ventilated, impeccably clean, with attached bathroom and ample luggage space.',
    features: [
      'Attached Modern Bathroom',
      '24×7 Hot Water',
      'Ceiling Fans & High Ventilation',
      'Clean Cotton Bed Linens',
      'Wardrobe & Dressing Mirror',
      'Safe On-site Parking'
    ],
    attachedBathroom: true,
    rating: 4.7,
    reviewCount: 215
  },
  {
    id: 'room-3bed-ac',
    title: '3 Bed AC (Hot Air) Room',
    category: '3bed',
    acType: 'ac',
    pricePerNight: 1699,
    originalPrice: 2200,
    guestCapacity: '3 Adults + 2 Children',
    bedType: '1 Double Bed + 1 Single Bed',
    image: '/src/assets/images/regenerated_image_1784890216303.jpg',
    description: 'Deluxe 3 Bed AC Room equipped with Hot Air temperature control. Perfect for families seeking extra comfort and peace of mind after temple darshan.',
    features: [
      'High-Capacity Split AC (Hot/Cold)',
      'Attached Spotless Bathroom',
      '24×7 Continuous Hot Water',
      'High Definition LED TV',
      'Free High-Speed Wi-Fi',
      'Power Backup Generator',
      'Instant Room Assistance'
    ],
    attachedBathroom: true,
    popularTag: 'Best Choice for Families',
    rating: 4.9,
    reviewCount: 390
  },
  {
    id: 'room-4bed-non-ac',
    title: '4 Bed Non-AC Room',
    category: '4bed',
    acType: 'non-ac',
    pricePerNight: 1499,
    originalPrice: 1900,
    guestCapacity: '4 Adults + 2 Children',
    bedType: '2 King/Double Beds',
    image: '/src/assets/images/regenerated_image_1784891397515.jpg',
    description: 'Economical 4 Bed Non-AC room ideal for joint families or friend groups traveling together to Dharmasthala. Features 2 large beds and attached washroom.',
    features: [
      'Attached Clean Washroom',
      '24×7 Hot & Cold Water',
      '2 Double Beds with Fresh Linen',
      'Multiple Electric Charging Outlets',
      'Spacious Seating Area',
      'Secure Parking Area'
    ],
    attachedBathroom: true,
    rating: 4.8,
    reviewCount: 260
  },
  {
    id: 'room-4bed-ac',
    title: '4 Bed AC (Hot Air) Room',
    category: '4bed',
    acType: 'ac',
    pricePerNight: 2199,
    originalPrice: 2800,
    guestCapacity: '4 Adults + 2 Children',
    bedType: '2 Large Double Beds',
    image: '/src/assets/images/regenerated_image_1784891400890.jpg',
    description: 'Spacious Luxury 4 Bed AC Room with Hot Air heating and cooling. Offers premium comfort, satellite TV, attached private bathroom, and quick access to temple.',
    features: [
      'Heavy Duty Split AC with Hot Air',
      'Attached Deluxe Bathroom',
      '24 Hours Geyser Hot Water',
      'Large LED TV with Channels',
      'Free High-Speed Wi-Fi',
      'In-room Dining Table',
      'Daily Linen Service'
    ],
    attachedBathroom: true,
    popularTag: 'Top Rated Family Suite',
    rating: 4.9,
    reviewCount: 510
  },
  {
    id: 'room-group-non-ac',
    title: '5+ Bed Non-AC Group Hall',
    category: 'group',
    acType: 'non-ac',
    pricePerNight: 2499,
    originalPrice: 3200,
    guestCapacity: '5 to 10 Pilgrims',
    bedType: 'Multiple Individual Beds',
    image: '/src/assets/images/group_hall_stay_1784868127717.jpg',
    description: 'Very spacious and hygienic Group Stay Hall designed for larger pilgrim groups, tour buses, and family clans. Includes multiple attached toilets and hot water.',
    features: [
      'Multiple Clean Beds & Pillows',
      '2 Attached Clean Bathrooms',
      '24×7 Hot Water Availability',
      'Ceiling Fans & High Circulation',
      'Spacious Luggage Storage Racks',
      'Dedicated Bus/Tempo Parking'
    ],
    attachedBathroom: true,
    rating: 4.8,
    reviewCount: 195
  },
  {
    id: 'room-group-ac',
    title: '5+ Bed AC (Hot Air) Group Hall',
    category: 'group',
    acType: 'ac',
    pricePerNight: 3499,
    originalPrice: 4500,
    guestCapacity: '6 to 12 Pilgrims',
    bedType: 'Individual Beds + Extra Cots',
    image: '/src/assets/images/regenerated_image_1784891402731.jpg',
    description: 'Fully Air-Conditioned Group Hall with Hot Air climate control. Perfect for large pilgrim groups wanting a luxurious shared stay experience near Dharmasthala Temple.',
    features: [
      'Dual High Capacity AC Units (Hot Air)',
      '2 Deluxe Attached Bathrooms',
      '24×7 Hot Water System',
      'Large Smart LED TV',
      'Free High-Speed Wi-Fi',
      'Power Backup',
      'Personal Locker & Storage'
    ],
    attachedBathroom: true,
    popularTag: 'Best for Group Pilgrimages',
    rating: 5.0,
    reviewCount: 230
  }
];

export const HOTEL_PHONE = '+91 74776 93209';
export const HOTEL_WHATSAPP_NUMBER = '917477693209';
export const HOTEL_NAME = 'Rajathadri Guest House';
export const HOTEL_ADDRESS = 'Near Main Temple Road, Dharmasthala, Dakshina Kannada, Karnataka - 574216';
export const HOTEL_MAP_URL = 'https://maps.google.com/?q=Dharmasthala+Karnataka';
