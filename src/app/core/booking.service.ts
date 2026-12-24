import { Injectable, computed, signal } from '@angular/core';
import { Booking, GuestInfo, SearchCriteria, Stay } from './models';
import { calcPrice } from './pricing';
import { nightsBetween } from './date-utils';

const STORAGE_KEY = 'hotel-booking.bookings';

/** Keeps bookings in localStorage. Swap for an API when a backend exists. */
@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly _bookings = signal<Booking[]>(this.load());

  readonly bookings = this._bookings.asReadonly();
  readonly activeCount = computed(() => this._bookings().filter((b) => b.status === 'confirmed').length);

  create(stay: Stay, criteria: SearchCriteria, guest: GuestInfo): Booking {
    const nights = nightsBetween(criteria.checkIn, criteria.checkOut);
    const booking: Booking = {
      code: this.newCode(),
      stayId: stay.id,
      stayName: stay.name,
      stayImage: stay.images[0],
      province: stay.province,
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      guests: criteria.guests,
      guest,
      price: calcPrice(stay.pricePerNight, nights),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    this.update([booking, ...this._bookings()]);
    return booking;
  }

  cancel(code: string): void {
    this.update(this._bookings().map((b) => (b.code === code ? { ...b, status: 'cancelled' } : b)));
  }

  private update(list: Booking[]): void {
    this._bookings.set(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  private load(): Booking[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Booking[];
    } catch {
      return [];
    }
  }

  private newCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'BK';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }
}
