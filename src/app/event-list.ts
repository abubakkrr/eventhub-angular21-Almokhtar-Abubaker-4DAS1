import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Catalog } from './catalog';
import { EventCard } from './event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard, CurrencyPipe],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
  readonly catalog = inject(Catalog);
  readonly categories = computed(() => ['All', ...new Set(this.catalog.events().map(e => e.category))]);
}
