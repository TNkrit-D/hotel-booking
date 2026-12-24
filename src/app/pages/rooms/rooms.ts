import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { BookingService } from '../../core/booking.service';
import { RoomService } from '../../core/room.service';
import { nightsBetween } from '../../core/date-utils';
import { ThaiDatePipe } from '../../core/thai-date.pipe';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { RoomCard } from '../../shared/room-card/room-card';

@Component({
  selector: 'app-rooms',
  imports: [SearchBar, RoomCard, ThaiDatePipe],
  templateUrl: './rooms.html',
  styleUrl: './rooms.scss',
})
export class Rooms {
  private readonly roomService = inject(RoomService);
  private readonly bookingService = inject(BookingService);

  // Bound from query params (withComponentInputBinding)
  readonly checkIn = input('');
  readonly checkOut = input('');
  readonly guests = input(0, { transform: numberAttribute });

  readonly nights = computed(() => nightsBetween(this.checkIn(), this.checkOut()));
  readonly hasDates = computed(() => this.nights() > 0);

  readonly rooms = computed(() =>
    this.roomService
      .all()
      .map((room) => ({
        room,
        available: this.hasDates() ? this.bookingService.availableUnits(room, this.checkIn(), this.checkOut()) : null,
        tooSmall: !!this.guests() && room.maxGuests < this.guests(),
      }))
      // bookable rooms first, keep original order otherwise
      .sort((a, b) => Number(a.available === 0 || a.tooSmall) - Number(b.available === 0 || b.tooSmall)),
  );

  readonly bookableCount = computed(() => this.rooms().filter((r) => r.available !== 0 && !r.tooSmall).length);

  readonly carryQuery = computed(() => ({
    checkIn: this.checkIn() || null,
    checkOut: this.checkOut() || null,
    guests: this.guests() || null,
  }));
}
