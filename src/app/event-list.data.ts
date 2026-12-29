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
    id: 1, title: 'Street Photography', category: 'Workshop',
    date: '2027-02-06T10:00', place: 'Arts Building', price: 8, imageUrl: 'art/camera.svg',
    description: 'Bring a phone or camera for a guided walk through campus. Practice framing, work with natural light and pick one shot for a group critique.'
  },
  {
    id: 2, title: 'Inside the Podcast Studio', category: 'Talk',
    date: '2027-02-09T17:30', place: 'Radio Studio A', price: 0, imageUrl: 'art/mic.svg',
    description: 'The student radio crew takes a story from rough notes to a finished episode. Hear the raw audio and ask the hosts how they choose what stays in the edit.'
  },
  {
    id: 3, title: '3×3 Basketball Cup', category: 'Sport',
    date: '2027-02-13T14:00', place: 'North Court', price: 5, imageUrl: 'art/ball.svg',
    description: 'Play short half-court games in a round-robin tournament. Come with a team of three or arrive fifteen minutes early to join one. Bring indoor shoes.'
  },
  {
    id: 4, title: 'Creative Coding', category: 'Workshop',
    date: '2027-02-16T16:00', place: 'Digital Lab 2', price: 0, imageUrl: 'art/code.svg',
    description: 'Turn loops and simple shapes into a generative poster in JavaScript. Bring a laptop with a browser. Beginners are welcome.'
  },
  {
    id: 5, title: 'Campus Plant Swap', category: 'Meetup',
    date: '2027-02-20T11:00', place: 'Glasshouse', price: 0, imageUrl: 'art/plant.svg',
    description: 'Trade rooted cuttings with other students and learn how to care for your new plant. The garden club will have spare pots and starter plants for first-time growers.'
  },
  {
    id: 6, title: 'Chess Social', category: 'Meetup',
    date: '2027-02-25T18:00', place: 'Union Café', price: 2, imageUrl: 'art/chess.svg',
    description: 'Try a five-minute game, solve a puzzle with a partner or learn the opening moves at the beginners’ table. Boards and clocks are provided.'
  }
];
