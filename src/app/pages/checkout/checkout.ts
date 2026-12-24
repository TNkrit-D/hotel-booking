import { Component, computed, inject, input, numberAttribute, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BookingService } from '../../core/booking.service';
import { RoomService } from '../../core/room.service';
import { nightsBetween, today } from '../../core/date-utils';
import { calcPrice } from '../../core/pricing';
import { ThaiDatePipe } from '../../core/thai-date.pipe';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, DecimalPipe, RouterLink, ThaiDatePipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  private readonly roomService = inject(RoomService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly id = input.required<string>();
  readonly checkIn = input('');
  readonly checkOut = input('');
  readonly guests = input(1, { transform: numberAttribute });

  readonly property = this.roomService.property;
  readonly room = computed(() => this.roomService.getById(this.id()));
  readonly available = computed(() => {
    const r = this.room();
    return r ? this.bookingService.availableUnits(r, this.checkIn(), this.checkOut()) : 0;
  });
  readonly nights = computed(() => nightsBetween(this.checkIn(), this.checkOut()));
  readonly price = computed(() => calcPrice(this.room()?.pricePerNight ?? 0, this.nights()));
  readonly validTrip = computed(() => {
    const s = this.room();
    return !!s && this.nights() > 0 && this.checkIn() >= today() && this.guests() >= 1 && this.guests() <= s.maxGuests && this.available() > 0;
  });

  readonly submitting = signal(false);
  readonly error = signal('');

  readonly form = this.fb.group({
    firstName: ['', [Validators.required, Validators.maxLength(60)]],
    lastName: ['', [Validators.required, Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^0\d{8,9}$/)]],
    request: ['', Validators.maxLength(300)],
    acceptTerms: [false, Validators.requiredTrue],
  });

  invalid(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    const room = this.room();
    if (this.form.invalid || !room || !this.validTrip()) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const { acceptTerms, ...guest } = this.form.getRawValue();
    const booking = this.bookingService.create(
      room,
      { checkIn: this.checkIn(), checkOut: this.checkOut(), guests: this.guests() },
      guest,
    );
    if (!booking) {
      this.submitting.set(false);
      this.error.set('ขออภัย ห้องประเภทนี้เพิ่งถูกจองเต็มในวันที่เลือก กรุณาเลือกวันหรือห้องอื่น');
      return;
    }
    this.router.navigate(['/bookings'], { queryParams: { new: booking.code } });
  }
}
