# EventHub — April campus agenda

**Abubaker Almokhtar · 4DAS1**  
Angular 21 mini-project

EventHub helps students plan a month of activities and see how much their choices cost. The sample agenda has six fictional events inspired by Tunisia, from a Nabeul tile workshop to a coastal cleanup. Three are free. Prices use Tunisian dinars (TND) and times are local.

## Run the project

Use Node.js 24 with npm. From the folder containing `package.json`, run the following commands.

```sh
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). The start script runs the local Angular CLI with `ng serve`. Stop it with Ctrl+C.

| Command | Purpose |
| --- | --- |
| `npm test` | Run six Vitest tests once using Angular’s unit test builder and jsdom. |
| `npm run build` | Generate the production files in `dist/eventhub/browser`. |

Tested with Angular 21.2.28, Angular CLI 21.2.34, TypeScript 5.9.3, Vitest 4.1.12, Node.js 24.22.3 and npm 11.6.2.

## Try a student budget

1. Choose **Workshop**. Save Nabeul Tile Studio and Tabouna Bread Lab using their hearts. The total is TND 19.5.
2. Select **All** and **Free only**. Three activities appear. The total stays the same because filtering keeps both saved workshops.
3. Choose **Favorites** while the free filter is on. No events match. **Show all events** resets the filters and keeps the two saved activities.
4. Open Nabeul Tile Studio and remove it from favorites. Return to the agenda to see TND 7.5 remaining.
5. Search for `cafe malouf` to match both the venue and title of Malouf Listening Circle. Accents and capitalization are optional.

The app runs entirely in the browser. Favorites and filters survive route changes and reset on reload. The illustrations, coastal banner and favicon are local SVGs in `public/`.

## Code guide

| Component | Role |
| --- | --- |
| App | Keeps the header above the router outlet. |
| Header | Links to Events and About and marks the active section. |
| EventList | Renders the search box, filters and budget. It tracks event cards by ID and handles each card’s toggle output. |
| EventCard | Receives an event and favorite state through signal inputs. It formats dates and fees with pipes and emits the ID when the heart is pressed. |
| EventDetails | Uses the URL parameter to find an event. It updates the same favorites as the agenda and handles missing IDs. |
| About | Explains how to plan a month. Angular downloads it on the first visit. |
| NotFound | Offers a route back to the agenda for unrecognized paths. |

Edit `src/app/event-list.data.ts` to change the activities. In `src/app/catalog.ts`, signals store the agenda, selected IDs and filters. Separate computed values produce the visible list, saved count and full cost.

## Browser verification

| Check | Expected result |
| --- | --- |
| Visit `/` | The browser redirects to `/events` with six events and Events highlighted. |
| Open `/events/1` | The workshop details appear with the correct heart selection reflected in the button. |
| Open `/events/999` or `/events/bad` | Event not found appears. |
| Open `/missing` | The 404 page links back to Events. |
| Inspect Network on `/events`, then open About twice | About highlights. Its JavaScript chunk loads on the first visit only. |
| Resize to a phone width | The controls wrap and the event rows become compact cards. |

## Screenshots

### April agenda
![Desktop agenda with six dated activities](screenshots/catalog.png)

### Saved workshop
![Nabeul Tile Studio with a button to remove the saved workshop](screenshots/details.png)

### Mobile budget
<img src="screenshots/mobile.png" width="340" alt="Two workshops with one favorite and the saved total">

