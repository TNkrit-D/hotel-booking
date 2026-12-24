import { Component, computed, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BookingService } from '../../core/booking.service';
import { RoomService } from '../../core/room.service';
import { addDays, nightsBetween, today } from '../../core/date-utils';
import { calcPrice } from '../../core/pricing';

@Component({
  selector: 'app-room-detail',
  imports: [FormsModule, DecimalPipe, RouterLink],
  templateUrl: './room-detail.html',
  styleUrl: './room-detail.scss',
})
export class RoomDetail {
  private readonly roomService = inject(RoomService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  // Route param + query params
  readonly id = input.required<string>();
  readonly checkIn = input('');
  readonly checkOut = input('');
  readonly guests = input(0, { transform: numberAttribute });

  readonly property = this.roomService.property;
  readonly room = computed(() => this.roomService.getById(this.id()));

  readonly minDate = today();
  readonly ci = signal(addDays(today(), 7));
  readonly co = signal(addDays(today(), 9));
  readonly g = signal(2);
  readonly activeImage = signal(0);

  readonly nights = computed(() => nightsBetween(this.ci(), this.co()));
  readonly price = computed(() => calcPrice(this.room()?.pricePerNight ?? 0, this.nights()));
  readonly guestOptions = computed(() => Array.from({ length: this.room()?.maxGuests ?? 1 }, (_, i) => i + 1));
  readonly available = computed(() => {
    const r = this.room();
    return r && this.nights() > 0 ? this.bookingService.availableUnits(r, this.ci(), this.co()) : 0;
  });
  readonly canBook = computed(() => this.nights() > 0 && this.ci() >= this.minDate && this.available() > 0);

  constructor() {
    effect(() => {
      if (this.checkIn()) this.ci.set(this.checkIn());
      if (this.checkOut()) this.co.set(this.checkOut());
      const max = this.room()?.maxGuests ?? 1;
      this.g.set(Math.min(this.guests() || 2, max));
      this.activeImage.set(0);
    });
  }

  onCheckInChange(value: string): void {
    this.ci.set(value);
    if (this.co() <= value) this.co.set(addDays(value, 1));
  }

  book(): void {
    if (!this.canBook()) return;
    this.router.navigate(['/checkout', this.id()], {
      queryParams: { checkIn: this.ci(), checkOut: this.co(), guests: this.g() },
    });
  }
}
