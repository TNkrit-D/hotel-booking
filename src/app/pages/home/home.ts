import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StayService } from '../../core/stay.service';
import { POPULAR_DESTINATIONS } from '../../core/stays.data';
import { SearchBar } from '../../shared/search-bar/search-bar';
import { StayCard } from '../../shared/stay-card/stay-card';

@Component({
  selector: 'app-home',
  imports: [SearchBar, StayCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly stays = inject(StayService);

  readonly featured = this.stays.featured(4);
  readonly destinations = POPULAR_DESTINATIONS.map((name) => ({
    name,
    count: this.stays.search({ location: name }).length,
    image: this.stays.search({ location: name })[0]?.images[0],
  }));
}
