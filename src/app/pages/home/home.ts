import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RoomService } from '../../core/room.service';
import { SearchBar } from '../../shared/search-bar/search-bar';

@Component({
  selector: 'app-home',
  imports: [SearchBar, RouterLink, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly roomService = inject(RoomService);

  readonly property = this.roomService.property;
  readonly rooms = this.roomService.all();
  readonly startingPrice = this.roomService.startingPrice();
}
