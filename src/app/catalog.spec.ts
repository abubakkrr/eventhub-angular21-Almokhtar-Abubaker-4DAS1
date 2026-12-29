import { describe, expect, it } from 'vitest';
import { Catalog } from './catalog';

describe('Campus agenda', () => {
  it('starts with six distinct events in date order', () => {
    const items = new Catalog().matches();
    expect(new Set(items.map(e => e.id)).size).toBe(6);
    const dates = items.map(e => e.date);
    expect(dates).toEqual([...dates].sort());
  });

  it('matches words across the venue and title without accents or case', () => {
    const plan = new Catalog();
    plan.search.set('  CAFE   malouf ');
    expect(plan.matches().map(e => e.id)).toEqual([4]);
  });

  it('combines search, category and price filters', () => {
    const plan = new Catalog();
    plan.category.set('Workshop');
    expect(plan.matches()).toHaveLength(2);
    plan.search.set('bread');
    expect(plan.matches().map(e => e.id)).toEqual([5]);
    plan.freeOnly.set(true);
    expect(plan.matches()).toEqual([]);
  });

  it('keeps hidden favorites in the budget and subtracts removed fees', () => {
    const plan = new Catalog();
    [1, 2, 5].forEach(id => plan.toggleFavorite(id));
    plan.onlyFavorites.set(true);
    plan.freeOnly.set(true);
    expect(plan.matches().map(e => e.id)).toEqual([2]);
    expect(plan.total()).toBe(19.5);
    plan.toggleFavorite(1);
    expect(plan.total()).toBe(7.5);
    expect(plan.count()).toBe(2);
  });

  it('resets the filters without erasing saved events', () => {
    const plan = new Catalog();
    plan.toggleFavorite(3);
    plan.search.set('unknown');
    plan.category.set('Music');
    plan.onlyFavorites.set(true);
    plan.freeOnly.set(true);
    plan.resetFilters();
    expect(plan.matches()).toHaveLength(6);
    expect(plan.favorites()).toEqual([3]);
  });
});
