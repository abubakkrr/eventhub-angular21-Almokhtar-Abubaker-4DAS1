import { Routes } from '@angular/router';
import { EventList } from './event-list';
import { EventDetails } from './event-details';
import { NotFound } from './not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'events' },
  { path: 'events', component: EventList, title: 'Campus events | EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Event details | EventHub' },
  { path: 'about', loadComponent: () => import('./about').then(m => m.About), title: 'About | EventHub' },
  { path: '**', component: NotFound, title: 'Page not found | EventHub' }
];
