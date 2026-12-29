import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { expect, it } from 'vitest';
import { Catalog } from './catalog';
import { EventDetails } from './event-details';

it('shares the details button with the catalog and handles an unknown ID', () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const page = TestBed.createComponent(EventDetails);
  const catalog = TestBed.inject(Catalog);
  page.componentRef.setInput('id', '1');
  page.detectChanges();
  const button = page.nativeElement.querySelector('button') as HTMLButtonElement;
  button.click();
  page.detectChanges();
  expect(catalog.favorites()).toEqual([1]);
  expect(button.textContent).toContain('Remove from favorites');
  button.click();
  expect(catalog.count()).toBe(0);
  page.componentRef.setInput('id', '999');
  page.detectChanges();
  expect(page.nativeElement.textContent).toContain('Event not found');
});
