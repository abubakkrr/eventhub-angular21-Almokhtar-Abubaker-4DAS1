export interface CampusEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const events: CampusEvent[] = [
  {
    id: 1, title: 'Nabeul Tile Studio', category: 'Workshop',
    date: '2027-04-03T10:00', place: 'Atelier Jasmin', price: 12, imageUrl: 'art/tile.svg',
    description: 'Sketch a geometric motif on a practice tile, then paint a ceramic coaster in cobalt and turquoise. The workshop fee covers the tile, brushes and glazing. Collect your finished piece the following week.'
  },
  {
    id: 2, title: 'Coastline Cleanup', category: 'Outdoors',
    date: '2027-04-06T08:30', place: 'Campus main gate', price: 0, imageUrl: 'art/sail.svg',
    description: 'Meet at the main gate for a shared ride to the coast. Teams will collect and sort beach litter, then map the areas that need a second visit. Gloves and bags are provided. Bring a water bottle.'
  },
  {
    id: 3, title: 'Short Films After Class', category: 'Screening',
    date: '2027-04-09T18:30', place: 'Amphi Carthage', price: 5, imageUrl: 'art/film.svg',
    description: 'Watch three student shorts set in different parts of Tunisia. After the screening, the directors will take questions about filming on location and working with a small crew. English subtitles are included.'
  },
  {
    id: 4, title: 'Malouf Listening Circle', category: 'Music',
    date: '2027-04-14T17:00', place: 'Café El Medina', price: 0, imageUrl: 'art/oud.svg',
    description: 'Listen for the oud and violin in a live introduction to Tunisian malouf. Student musicians will break down a rhythm and invite everyone to clap along. No instrument or experience needed.'
  },
  {
    id: 5, title: 'Tabouna Bread Lab', category: 'Workshop',
    date: '2027-04-18T11:30', place: 'Student kitchen', price: 7.5, imageUrl: 'art/bread.svg',
    description: 'Mix and shape traditional round loaves with the campus cooking club. Compare two ways of proofing dough and taste the bread with local olive oil. Ingredients are included. This activity uses wheat.'
  },
  {
    id: 6, title: 'Hilltop Nature Walk', category: 'Outdoors',
    date: '2027-04-24T09:00', place: 'Campus main gate', price: 0, imageUrl: 'art/hike.svg',
    description: 'Join the environment club for a gentle two-hour walk. Learn to identify native plants and add your observations to the club’s field journal. Wear comfortable shoes and bring water.'
  }
];
