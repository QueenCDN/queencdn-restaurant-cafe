/** The weekly program: a different evening every day. Index 0 = Sunday (like Date.getDay()). */
import type { ImageMetadata } from 'astro';
import brunch from '../assets/events/brunch.jpg';
import vermut from '../assets/events/vermut.jpg';
import acoustic from '../assets/events/acoustic.jpg';
import wineTasting from '../assets/events/wine-tasting.jpg';
import jazz from '../assets/events/jazz.jpg';
import karaoke from '../assets/events/karaoke.jpg';
import oven from '../assets/place/oven-arch.jpg';

export interface WeekDay {
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  short: string;
  long: string;
  title: string;
  /** Title with one italic word (HTML) */
  titleHtml: string;
  tagline: string;
  time: string;
  kind: string;
  entry: string;
  text: string;
  pairing?: string;
  image: ImageMetadata;
  imageAlt: string;
  closed?: boolean;
}

export const week: WeekDay[] = [
  {
    dow: 1,
    short: 'Mon',
    long: 'Monday',
    title: 'The fire rests',
    titleHtml: 'The fire <em>rests</em>',
    tagline: 'Closed',
    time: 'Closed all day',
    kind: 'Day off',
    entry: '',
    text: 'On Mondays we let the oven cool down, clean the grill and visit the market. See you on Tuesday from 18:00.',
    image: oven,
    imageAlt: 'The empty wood-fired oven with the last embers',
    closed: true,
  },
  {
    dow: 2,
    short: 'Tue',
    long: 'Tuesday',
    title: 'Pasta & vermut',
    titleHtml: 'Pasta &amp; <em>vermut</em>',
    tagline: 'All pasta €12',
    time: '18:00 – 23:30',
    kind: 'Food night',
    entry: 'Every pasta €12 · vermut €3',
    text: 'The quietest night of the week and the best deal: every hand-made pasta is €12, and the house vermut from Reus is €3 until 21:00.',
    pairing: 'Pappardelle, slow ragù · €12 tonight',
    image: vermut,
    imageAlt: 'Glass of vermut on ice with orange',
  },
  {
    dow: 3,
    short: 'Wed',
    long: 'Wednesday',
    title: 'Acoustic Wednesday',
    titleHtml: 'Acoustic <em>Wednesday</em>',
    tagline: 'Acoustic night',
    time: '20:30 – 22:30',
    kind: 'Guitar & voice',
    entry: 'Free entry',
    text: 'One microphone, one guitar and a corner by the oven. Local musicians play Catalan rumba, bossa nova and old Mediterranean songs between the courses. Quiet enough to talk, loud enough to sing along.',
    pairing: 'Smoked negroni · €11',
    image: acoustic,
    imageAlt: 'Hands playing an acoustic guitar in warm light',
  },
  {
    dow: 4,
    short: 'Thu',
    long: 'Thursday',
    title: 'Wine by the fire',
    titleHtml: 'Wine by <em>the fire</em>',
    tagline: 'Wine by the fire',
    time: '19:30 – 21:30',
    kind: 'Open tasting',
    entry: '3 glasses + bread & cheese · €18',
    text: 'Three Catalan wines poured at the bar by the oven, with ember bread and cheese. A different cellar every week, no booking needed for the bar, tables as usual.',
    pairing: 'Priorat red · €7 a glass',
    image: wineTasting,
    imageAlt: 'Four glasses of wine on a wooden barrel',
  },
  {
    dow: 5,
    short: 'Fri',
    long: 'Friday',
    title: 'Jazz trio',
    titleHtml: 'Jazz <em>trio</em>',
    tagline: 'Jazz trio',
    time: '21:00 – 23:30',
    kind: 'Live jazz',
    entry: 'Free entry, tables from 20:30',
    text: 'Sax, double bass and a small drum kit in the back room. Two sets of standards and Mediterranean jazz, with the kitchen open until 01:00.',
    pairing: 'Lamb on the bone · €27',
    image: jazz,
    imageAlt: 'Close-up of a golden saxophone',
  },
  {
    dow: 6,
    short: 'Sat',
    long: 'Saturday',
    title: 'Karaoke late',
    titleHtml: 'Karaoke <em>late</em>',
    tagline: 'Karaoke late',
    time: 'Dinner from 13:00 · karaoke 23:00 – 01:00',
    kind: 'Sing-along',
    entry: 'Free entry, songs on request',
    text: 'After dinner the back room turns into a small karaoke club: a vintage mic, a big list of Spanish, Italian and English hits and a crowd that always sings along.',
    pairing: 'Cava brut · €6 a glass',
    image: karaoke,
    imageAlt: 'Vintage microphone in a warm-lit bar',
  },
  {
    dow: 0,
    short: 'Sun',
    long: 'Sunday',
    title: 'Brunch & kids',
    titleHtml: 'Brunch &amp; <em>kids</em>',
    tagline: 'Brunch & kids',
    time: '11:00 – 17:00',
    kind: 'Family brunch',
    entry: 'Brunch menu · €24, kids €12',
    text: 'Eggs from the oven, pan con tomate, fruit from the grill and pastries. Kids make their own flatbread with our pizza peel at 12:30.',
    pairing: 'Rosemary lemonade · €4',
    image: brunch,
    imageAlt: 'Brunch plates with coffee, fruit and toast',
  },
];

export const dayByDow = (dow: number) => week.find((d) => d.dow === dow)!;
