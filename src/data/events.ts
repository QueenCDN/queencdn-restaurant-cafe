/** Special dates: bigger evenings booked by the seat */
import type { ImageMetadata } from 'astro';
import jazz from '../assets/events/jazz.jpg';
import wineTasting from '../assets/events/wine-tasting.jpg';
import flamenco from '../assets/events/flamenco.jpg';
import newYear from '../assets/events/new-year.jpg';

export interface SpecialEvent {
  id: string;
  /** ISO date */
  date: string;
  time: string;
  kind: string;
  title: string;
  text: string;
  includes: string[];
  price: number;
  seatsLeft: number;
  image: ImageMetadata;
  imageAlt: string;
}

export const specialEvents: SpecialEvent[] = [
  {
    id: 'fire-brass',
    date: '2026-12-12',
    time: '21:00',
    kind: 'Live music',
    title: 'Fire & brass night',
    text: 'A five-piece jazz band in the main room and a set of sharing plates from the fire.',
    includes: ['5 sharing plates from the fire', 'Dessert', 'Two sets of live jazz'],
    price: 38,
    seatsLeft: 14,
    image: jazz,
    imageAlt: 'Golden saxophone in warm stage light',
  },
  {
    id: 'priorat',
    date: '2026-12-18',
    time: '19:30',
    kind: 'Wine tasting',
    title: 'Priorat by the glass',
    text: 'Six wines from three small cellars in Priorat, with cheese and ember bread.',
    includes: ['6 wines', 'Cheese & charcuterie', 'Ember bread and oil'],
    price: 45,
    seatsLeft: 8,
    image: wineTasting,
    imageAlt: 'Glasses of wine lined up on a barrel',
  },
  {
    id: 'rumba',
    date: '2026-12-20',
    time: '21:30',
    kind: 'Live music',
    title: 'Rumba catalana night',
    text: 'Guitar, cajón and hand claps: a rumba trio from Gràcia plays until midnight.',
    includes: ['Regular menu', 'Two sets of rumba', 'Free entry with dinner'],
    price: 0,
    seatsLeft: 20,
    image: flamenco,
    imageAlt: 'Acoustic guitar in a dark room',
  },
  {
    id: 'new-year',
    date: '2026-12-31',
    time: '21:00',
    kind: 'Set menu',
    title: "New Year's long table",
    text: 'Seven courses from the fire at one long table, cava and grapes at midnight, DJ until 03:00.',
    includes: ['7 courses', 'Cava at midnight', 'Lucky grapes', 'DJ until 03:00'],
    price: 95,
    seatsLeft: 14,
    image: newYear,
    imageAlt: 'Long table with candles and flowers',
  },
];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const eventDate = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  return { day: d.getDate(), month: months[d.getMonth()], weekday: days[d.getDay()] };
};
