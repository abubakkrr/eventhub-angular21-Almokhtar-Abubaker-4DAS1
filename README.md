# EventHub

Abubaker’s Angular 21 mini-project for a student association. Browse six campus activities across four categories, open an event for more information and save a shortlist with the heart buttons. Three events are free. Times are local and prices are in US dollars.

## Run locally

Install Node.js 24 with npm. Open a terminal in the directory containing `package.json` and run

```sh
npm ci
npm start
```

Visit [localhost:4200](http://localhost:4200). The start script runs the local Angular CLI with `ng serve`. Stop it with Ctrl+C. Run `npm run build` to produce an optimized site in `dist/eventhub/browser`. A static host must serve `index.html` for application routes.

Tested with Angular 21.2.28, Angular CLI 21.2.34, TypeScript 5.9.3, Node.js 24.22.3 and npm 11.6.2.

## Components and data

| Component | Responsibility |
| --- | --- |
| App | Hosts the shared header and the router outlet. |
| Header | Shows the EventHub name and highlights the current navigation link, including Events on detail pages. |
| EventList | Combines the category and favorites filters, renders cards by event ID and updates favorite IDs. Offers a reset when no events match. |
| EventCard | Receives an event and its saved state through signal inputs. Formats the date and price, links to details and emits the ID when the heart is pressed. |
| EventDetails | Reads the route ID through component input binding and displays the matching event or an event-specific error. |
| About | Explains browsing and saving events. The router imports this component on demand. |
| NotFound | Handles unmatched paths with a link back to the catalog. |

The TypeScript array in `src/app/event-list.data.ts` and SVGs in `public/art` supply the catalog. The shared Catalog service exposes the event signal, stores filter and favorite signals and computes the favorite count. Changing pages preserves the selection. Reloading resets it. The app requires no API, database or login.

## Browser checks

The following scenarios passed in Edge with browser automation. To repeat them manually, start with a fresh page.

| Action | Expected result |
| --- | --- |
| Open `/` | Redirect to `/events` with six illustrated cards and Events highlighted. |
| Choose Workshop | Only Street Photography and Creative Coding remain. |
| Select Favorites with no saved events | “No events available” appears. Show all events restores the full list. |
| Save Street Photography and select Favorites | The counter reads 1 and the shortlist contains only that workshop. |
| Open View details | `/events/1` shows the description, time, location and fee. Events stays highlighted. |
| Open About, return to Events and remove the saved workshop | About highlights on its page. The selection survives navigation and removing the last favorite reduces the count to zero. |
| Visit `/events/999` or `/events/bad` | Event not found appears. |
| Visit `/missing` | The catch-all page displays Page not found. |
| At 390 px wide, choose Meetup | Two cards stack vertically without horizontal scrolling. |

To verify lazy loading, open DevTools → Network on `/events`, reload and filter by JS. Choose About and inspect the new JavaScript response for “About EventHub”. Navigate to Events and back to About. The browser loaded the About chunk only on the first visit during testing.

## Screenshots

### Desktop catalog
![Six campus events with category filters](screenshots/catalog.png)

### Workshop details
![Street Photography date, location and price](screenshots/details.png)

### Mobile favorites
<img src="screenshots/mobile.png" width="320" alt="Meetup filter with Campus Plant Swap saved">

