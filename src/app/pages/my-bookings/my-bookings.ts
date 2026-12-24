import { Component, computed, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../core/booking.service';
import { Booking } from '../../core/models';
import { today } from '../../core/date-utils';
import { ThaiDatePipe } from '../../core/thai-date.pipe';

type Tab = 'upcoming' | 'past' | 'cancelled';

@Component({
  selector: 'app-my-bookings',
  imports: [RouterLink, DecimalPipe, ThaiDatePipe],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.scss',
})
export class MyBookings {
  private readonly bookingService = inject(BookingService);

  /** ?new=CODE after a successful checkout */
  readonly new = input('');

  readonly tab = signal<Tab>('upcoming');
  readonly confirmCancel = signal<string | null>(null);

  readonly newBooking = computed(() => this.bookingService.bookings().find((b) => b.code === this.new() && b.status === 'confirmed'));

  private readonly groups = computed(() => {
    const t = today();
    const all = this.bookingService.bookings();
    return {
      upcoming: all.filter((b) => b.status === 'confirmed' && b.checkOut >= t),
      past: all.filter((b) => b.status === 'confirmed' && b.checkOut < t),
      cancelled: all.filter((b) => b.status === 'cancelled'),
    } satisfies Record<Tab, Booking[]>;
  });

  readonly tabs = computed(() => [
    { key: 'upcoming' as Tab, label: 'กำลังจะมาถึง', count: this.groups().upcoming.length },
    { key: 'past' as Tab, label: 'เข้าพักแล้ว', count: this.groups().past.length },
    { key: 'cancelled' as Tab, label: 'ยกเลิกแล้ว', count: this.groups().cancelled.length },
  ]);

  readonly list = computed(() => this.groups()[this.tab()]);

  cancel(code: string): void {
    this.bookingService.cancel(code);
    this.confirmCancel.set(null);
  }
}
