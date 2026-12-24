import { Injectable } from '@angular/core';
import { Stay, StayType } from './models';
import { STAYS } from './stays.data';

export type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'rating';

export interface StayFilter {
  location?: string;
  guests?: number;
  types?: StayType[];
  maxPrice?: number;
  freeCancelOnly?: boolean;
  sort?: SortKey;
}

/** Mock data source. Replace with HttpClient calls when a backend is ready. */
@Injectable({ providedIn: 'root' })
export class StayService {
  private readonly stays = STAYS;

  all(): Stay[] {
    return this.stays;
  }

  getById(id: string): Stay | undefined {
    return this.stays.find((s) => s.id === id);
  }

  featured(count = 4): Stay[] {
    return [...this.stays].sort((a, b) => b.rating - a.rating).slice(0, count);
  }

  maxPrice(): number {
    return Math.max(...this.stays.map((s) => s.pricePerNight));
  }

  search(f: StayFilter): Stay[] {
    const q = (f.location ?? '').trim().toLowerCase();
    let result = this.stays.filter((s) => {
      if (q && ![s.name, s.province, s.area].some((t) => t.toLowerCase().includes(q))) return false;
      if (f.guests && s.maxGuests < f.guests) return false;
      if (f.types?.length && !f.types.includes(s.type)) return false;
      if (f.maxPrice && s.pricePerNight > f.maxPrice) return false;
      if (f.freeCancelOnly && !s.freeCancel) return false;
      return true;
    });

    switch (f.sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }
    return result;
  }
}
