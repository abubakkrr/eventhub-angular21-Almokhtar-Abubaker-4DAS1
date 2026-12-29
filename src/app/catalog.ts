import { computed, Injectable, signal } from '@angular/core';
import { events } from './event-list.data';

function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
}

@Injectable({ providedIn: 'root' })
export class Catalog {
  readonly events = signal(events).asReadonly();
  readonly favorites = signal<number[]>([]);
  readonly count = computed(() => this.favorites().length);
  readonly category = signal('All');
  readonly onlyFavorites = signal(false);
  readonly freeOnly = signal(false);
  readonly search = signal('');

  // The plan total always includes saved activities hidden by a filter.
  readonly total = computed(() => this.events()
    .filter(item => this.favorites().includes(item.id))
    .reduce((sum, item) => sum + item.price, 0));

  readonly matches = computed(() => {
    const words = normalize(this.search()).split(/\s+/);
    return this.events().filter(item => {
      const text = normalize(item.title + ' ' + item.place);
      return (this.category() === 'All' || this.category() === item.category)
        && (!this.onlyFavorites() || this.favorites().includes(item.id))
        && (!this.freeOnly() || item.price === 0)
        && words.every(word => text.includes(word));
    });
  });

  toggleFavorite(id: number) {
    this.favorites.update(ids => ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
  }

  resetFilters() {
    this.search.set('');
    this.category.set('All');
    this.onlyFavorites.set(false);
    this.freeOnly.set(false);
  }
}
