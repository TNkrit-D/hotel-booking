import { Component, computed, inject, input, numberAttribute, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { STAY_TYPE_LABEL, StayType } from '../../core/models';
import { SortKey, StayService } from '../../core/stay.service';
import { nightsBetween } from '../../core/date-utils';
import { ThaiDatePipe } from '../../core/thai-date.pipe';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { StayCard } from '../../shared/stay-card/stay-card';

@Component({
  selector: 'app-stay-list',
  imports: [SearchBar, StayCard, FormsModule, DecimalPipe, ThaiDatePipe],
  templateUrl: './stay-list.html',
  styleUrl: './stay-list.scss',
})
export class StayList {
  private readonly stayService = inject(StayService);

  // Bound from query params (withComponentInputBinding)
  readonly location = input('');
  readonly checkIn = input('');
  readonly checkOut = input('');
  readonly guests = input(0, { transform: numberAttribute });

  readonly typeOptions = Object.entries(STAY_TYPE_LABEL) as [StayType, string][];
  readonly priceCeiling = this.stayService.maxPrice();

  readonly selectedTypes = signal<StayType[]>([]);
  readonly maxPrice = signal(this.priceCeiling);
  readonly freeCancelOnly = signal(false);
  readonly sort = signal<SortKey>('recommended');

  readonly nights = computed(() => nightsBetween(this.checkIn(), this.checkOut()));

  readonly results = computed(() =>
    this.stayService.search({
      location: this.location(),
      guests: this.guests() || undefined,
      types: this.selectedTypes(),
      maxPrice: this.maxPrice(),
      freeCancelOnly: this.freeCancelOnly(),
      sort: this.sort(),
    }),
  );

  readonly carryQuery = computed(() => ({
    checkIn: this.checkIn() || null,
    checkOut: this.checkOut() || null,
    guests: this.guests() || null,
  }));

  toggleType(type: StayType, checked: boolean): void {
    this.selectedTypes.update((list) => (checked ? [...list, type] : list.filter((t) => t !== type)));
  }

  reset(): void {
    this.selectedTypes.set([]);
    this.maxPrice.set(this.priceCeiling);
    this.freeCancelOnly.set(false);
    this.sort.set('recommended');
  }
}
