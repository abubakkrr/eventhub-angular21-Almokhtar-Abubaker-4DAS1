import { computed, Injectable, signal } from '@angular/core';
import { events } from './event-list.data';

@Injectable({ providedIn: 'root' })
export class Catalog {
  readonly events = signal(events).asReadonly();
  readonly favorites = signal<number[]>([]);
  readonly count = computed(() => this.favorites().length);
  readonly category = signal('All');
  readonly onlyFavorites = signal(false);
}
