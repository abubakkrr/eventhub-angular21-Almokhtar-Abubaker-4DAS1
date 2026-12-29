import { Component, computed, inject } from '@angular/core';
import { Catalog } from './catalog';
import { EventCard } from './event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
  readonly catalog = inject(Catalog);
  readonly categories = computed(() => ['All', ...new Set(this.catalog.events().map(e => e.category))]);
  readonly visible = computed(() => this.catalog.events().filter(event =>
    (this.catalog.category() === 'All' || event.category === this.catalog.category()) &&
    (!this.catalog.onlyFavorites() || this.catalog.favorites().includes(event.id))
  ));

  toggleFavorite(id: number) {
    this.catalog.favorites.update(ids => ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
  }

  reset() {
    this.catalog.category.set('All');
    this.catalog.onlyFavorites.set(false);
  }
}
