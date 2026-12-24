import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BookingService } from './core/booking.service';
import { PROPERTY } from './core/property.data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly bookings = inject(BookingService);
  protected readonly property = PROPERTY;
  protected readonly year = new Date().getFullYear() + 543;
}
