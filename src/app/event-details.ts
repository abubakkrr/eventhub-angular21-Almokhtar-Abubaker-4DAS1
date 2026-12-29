import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Catalog } from './catalog';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails {
  readonly id = input.required<string>();
  private readonly catalog = inject(Catalog);
  readonly event = computed(() => this.catalog.events().find(e => String(e.id) === this.id()));
}
