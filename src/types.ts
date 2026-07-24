export type NavTab = 
  | 'home' 
  | 'rooms' 
  | 'gallery' 
  | 'facilities' 
  | 'temple' 
  | 'about' 
  | 'faq' 
  | 'contact' 
  | 'booking' 
  | 'legal';

export type RoomCategory = '2bed' | '3bed' | '4bed' | 'group';
export type ACType = 'ac' | 'non-ac';

export interface Room {
  id: string;
  title: string;
  category: RoomCategory;
  acType: ACType;
  pricePerNight: number;
  originalPrice?: number;
  guestCapacity: string;
  bedType: string;
  image: string;
  description: string;
  features: string[];
  attachedBathroom: boolean;
  popularTag?: string;
  rating: number;
  reviewCount: number;
}

export interface BookingFormData {
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  guestsCount: number;
  fullName: string;
  phone: string;
  email?: string;
  specialRequests?: string;
  paymentPreference: 'whatsapp' | 'online' | 'payAtHotel';
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  roomBooked: string;
  verifiedPilgrim: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export type LegalPageKey =
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'booking'
  | 'payment'
  | 'rules'
  | 'children'
  | 'group'
  | 'disclaimer'
  | 'cookies'
  | 'accessibility'
  | 'sitemap';

export interface LegalContent {
  key: LegalPageKey;
  title: string;
  lastUpdated: string;
  sections: { heading: string; body: string }[];
}
