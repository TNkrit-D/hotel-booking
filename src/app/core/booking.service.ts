import { Injectable, computed, signal } from '@angular/core';
import { Booking, GuestInfo, RoomType, SearchCriteria } from './models';
import { calcPrice } from './pricing';
import { nightsBetween } from './date-utils';

const STORAGE_KEY = 'baansuan.bookings';

/** Keeps bookings in localStorage. Swap for an API when a backend exists. */
@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly _bookings = signal<Booking[]>(this.load());

  readonly bookings = this._bookings.asReadonly();
  readonly activeCount = computed(() => this._bookings().filter((b) => b.status === 'confirmed').length);

  /** Rooms of this type still free for every night between checkIn and checkOut. */
  availableUnits(room: RoomType, checkIn: string, checkOut: string): number {
    if (!checkIn || !checkOut || checkOut <= checkIn) return room.units;
    const taken = this._bookings().filter(
      (b) => b.status === 'confirmed' && b.roomId === room.id && b.checkIn < checkOut && b.checkOut > checkIn,
    ).length;
    return Math.max(0, room.units - taken);
  }

  /** Returns null when the room is no longer available. */
  create(room: RoomType, criteria: SearchCriteria, guest: GuestInfo): Booking | null {
    if (this.availableUnits(room, criteria.checkIn, criteria.checkOut) < 1) return null;
    const nights = nightsBetween(criteria.checkIn, criteria.checkOut);
    const booking: Booking = {
      code: this.newCode(),
      roomId: room.id,
      roomName: room.name,
      roomImage: room.images[0],
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      guests: criteria.guests,
      guest,
      price: calcPrice(room.pricePerNight, nights),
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
    let code = 'BS';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }
}
