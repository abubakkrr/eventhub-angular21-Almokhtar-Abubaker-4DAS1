import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CampusEvent } from './event-list.data';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCard {
  readonly event = input.required<CampusEvent>();
  readonly favorite = input.required<boolean>();
  readonly toggle = output<number>();
}
