import { Injectable } from '@angular/core';
import { RoomType } from './models';
import { PROPERTY, ROOM_TYPES } from './property.data';

/** Mock data source. Replace with HttpClient calls when a backend is ready. */
@Injectable({ providedIn: 'root' })
export class RoomService {
  readonly property = PROPERTY;

  all(): RoomType[] {
    return ROOM_TYPES;
  }

  getById(id: string): RoomType | undefined {
    return ROOM_TYPES.find((r) => r.id === id);
  }

  startingPrice(): number {
    return Math.min(...ROOM_TYPES.map((r) => r.pricePerNight));
  }
}
