import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { STAY_TYPE_LABEL, Stay } from '../../core/models';

@Component({
  selector: 'app-stay-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './stay-card.html',
  styleUrl: './stay-card.scss',
})
export class StayCard {
  readonly stay = input.required<Stay>();
  /** Query params to carry over (dates / guests). */
  readonly query = input<Record<string, unknown>>({});
  readonly nights = input(0);

  readonly typeLabel = computed(() => STAY_TYPE_LABEL[this.stay().type]);
}
