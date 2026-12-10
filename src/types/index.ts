export type Language = 'en' | 'om' | 'am';

export interface Room {
  id: string;
  slug: string;
  name: Record<Language, string>;
  category: Record<Language, string>;
  tagline: Record<Language, string>;
  description: Record<Language, string>;
  longDescription: Record<Language, string>;
  image: string;
  gallery: string[];
  bedType: Record<Language, string>;
  capacity: Record<Language, string>;
  size: string;
  hasBalcony: boolean;
  amenities: {
    key: string;
    label: Record<Language, string>;
    icon: string;
  }[];
  priceNote: Record<Language, string>;
}

export interface Experience {
  id: string;
  title: Record<Language, string>;
  category: Record<Language, string>;
  duration: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string>[];
  image: string;
  coordinationType: 'hotel_coordinated' | 'independent_operator';
  coordinationNote: Record<Language, string>;
}

export interface DiningItem {
  id: string;
  name: Record<Language, string>;
  category: 'ethiopian' | 'continental' | 'bakery' | 'beverage';
  description: Record<Language, string>;
  tag: Record<Language, string>;
  highlight?: boolean;
}

export interface BookingInquiry {
  referenceId: string;
  roomType: string;
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  fullName: string;
  email: string;
  phone: string;
  specialRequests?: string;
  submittedAt: string;
}

export interface ContactMessage {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredContact: 'phone' | 'email' | 'whatsapp';
  submittedAt: string;
}
