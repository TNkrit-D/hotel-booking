export interface Property {
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  line: string;
  mapUrl: string;
  checkInTime: string;
  checkOutTime: string;
  heroImage: string;
  gallery: string[];
  facilities: string[];
  policies: string[];
}

export interface RoomType {
  id: string;
  name: string;
  sizeSqm: number;
  bed: string;
  maxGuests: number;
  pricePerNight: number;
  /** How many physical rooms of this type the property has. */
  units: number;
  images: string[];
  amenities: string[];
  description: string;
  freeCancel: boolean;
}

export interface SearchCriteria {
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface GuestInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  request: string;
}

export interface PriceBreakdown {
  nights: number;
  subtotal: number;
  serviceCharge: number;
  vat: number;
  total: number;
}

export type BookingStatus = 'confirmed' | 'cancelled';

export interface Booking {
  code: string;
  roomId: string;
  roomName: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guest: GuestInfo;
  price: PriceBreakdown;
  status: BookingStatus;
  createdAt: string;
}
