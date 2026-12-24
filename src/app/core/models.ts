export type StayType = 'hotel' | 'resort' | 'villa' | 'apartment';

export const STAY_TYPE_LABEL: Record<StayType, string> = {
  hotel: 'โรงแรม',
  resort: 'รีสอร์ท',
  villa: 'วิลล่า',
  apartment: 'อพาร์ตเมนต์',
};

export interface Stay {
  id: string;
  name: string;
  type: StayType;
  province: string;
  area: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  images: string[];
  amenities: string[];
  description: string;
  freeCancel: boolean;
}

export interface SearchCriteria {
  location: string;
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
  stayId: string;
  stayName: string;
  stayImage: string;
  province: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guest: GuestInfo;
  price: PriceBreakdown;
  status: BookingStatus;
  createdAt: string;
}
