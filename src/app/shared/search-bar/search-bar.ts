import { Component, booleanAttribute, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { addDays, today } from '../../core/date-utils';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
})
export class SearchBar {
  private readonly router = inject(Router);

  /** Initial values (e.g. from the URL query string). */
  readonly initCheckIn = input('');
  readonly initCheckOut = input('');
  readonly initGuests = input(2);
  readonly compact = input(false, { transform: booleanAttribute });

  readonly minDate = today();
  readonly checkIn = signal(addDays(today(), 7));
  readonly checkOut = signal(addDays(today(), 9));
  readonly guests = signal(2);
  readonly error = signal('');

  constructor() {
    effect(() => {
      if (this.initCheckIn()) this.checkIn.set(this.initCheckIn());
      if (this.initCheckOut()) this.checkOut.set(this.initCheckOut());
      if (this.initGuests()) this.guests.set(this.initGuests());
    });
  }

  onCheckInChange(value: string): void {
    this.checkIn.set(value);
    if (this.checkOut() <= value) this.checkOut.set(addDays(value, 1));
  }

  submit(): void {
    if (!this.checkIn() || !this.checkOut() || this.checkOut() <= this.checkIn()) {
      this.error.set('วันเช็คเอาท์ต้องหลังวันเช็คอิน');
      return;
    }
    if (this.checkIn() < this.minDate) {
      this.error.set('ไม่สามารถเลือกวันที่ผ่านมาแล้ว');
      return;
    }
    this.error.set('');
    this.router.navigate(['/rooms'], {
      queryParams: { checkIn: this.checkIn(), checkOut: this.checkOut(), guests: this.guests() },
    });
  }
}
