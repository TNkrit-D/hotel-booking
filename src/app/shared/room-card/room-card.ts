import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RoomType } from '../../core/models';

@Component({
  selector: 'app-room-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './room-card.html',
  styleUrl: './room-card.scss',
})
export class RoomCard {
  readonly room = input.required<RoomType>();
  /** Query params to carry over (dates / guests). */
  readonly query = input<Record<string, unknown>>({});
  readonly nights = input(0);
  /** null = dates not chosen yet, so availability is unknown. */
  readonly available = input<number | null>(null);
  readonly tooSmall = input(false);

  readonly bookable = computed(() => this.available() !== 0 && !this.tooSmall());
}
