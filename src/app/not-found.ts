import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <span class="label">404</span>
    <h1>Page not found</h1>
    <a routerLink="/events">Back to events</a>
  `
})
export class NotFound {}
