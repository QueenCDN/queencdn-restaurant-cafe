/** Texts for the home page, About, reviews, contacts, reservation and page meta */
import heroFire from '../assets/place/hero-fire.jpg';
import ovenArch from '../assets/place/oven-arch.jpg';
import oven from '../assets/place/oven.jpg';
import bread from '../assets/place/bread.jpg';
import oil from '../assets/place/olive-oil.jpg';
import roomCandle from '../assets/place/room-candle.jpg';
import roomLamps from '../assets/place/room-lamps.jpg';
import roomFlowers from '../assets/place/room-flowers.jpg';
import longTable from '../assets/place/long-table.jpg';
import tableCandle from '../assets/place/table-candle.jpg';

export const hero = {
  label: 'Wood-fired kitchen · El Born, Barcelona',
  title: 'Fire, olive oil and <em>long evenings.</em>',
  text: 'Everything we cook meets the oak fire first. And every evening has its own soundtrack: guitar on Wednesdays, jazz on Fridays, karaoke on Saturdays.',
  image: heroFire,
  imageAlt: 'Flames rising in the wood-fired oven',
  facts: [
    { value: '450 °C', text: 'oak fire, lit at 16:00' },
    { value: '34', text: 'dishes, 11 from the fire' },
    { value: '6', text: 'evenings a week' },
  ],
  /** Today's special from the fire (the hero board) */
  special: { name: 'Whole sea bream', price: 29 },
};

export const whyFire = {
  label: 'Why fire',
  title: 'Three things <em>we never skip.</em>',
  text: 'No gas, no shortcuts. This is why some dishes take 25 minutes.',
  items: [
    { value: '450 °C', text: 'Oak and olive wood only. No gas, no electric grill, lit every day at 16:00.', image: oven, alt: 'Flatbread baking in the wood-fired oven', arch: true },
    { value: '17:00', text: 'Sourdough baked in the embers every afternoon, on every table with oil.', image: bread, alt: 'A loaf of dark-crusted sourdough' },
    { value: '1 grove', text: 'Arbequina olive oil from a single grove in Priorat, pressed every October.', image: oil, alt: 'Olive oil poured into a small bowl next to bread and olives' },
  ],
};

export const reviews = {
  score: '4.8',
  count: '1,180',
  items: [
    { text: 'The octopus is the best I have had outside Galicia, and the bread with that olive oil should be illegal.', name: 'Laura & Pau', about: 'Octopus' },
    { text: 'Came for dinner on Acoustic Wednesday and stayed until closing. The guitarist took requests.', name: 'Tom H.', about: 'Wednesday' },
    { text: 'Saturday karaoke after a lamb dinner. My friends still have not forgiven my ABBA.', name: 'Marta G.', about: 'Lamb · karaoke' },
    { text: 'Booked a table for six in two taps. The sea bream took 25 minutes, exactly as they said. Worth every minute.', name: 'Jonas K.', about: 'Sea bream' },
    { text: 'Sunday brunch is our new tradition. The kids made their own flatbread and talked about it all week.', name: 'Anna R.', about: 'Sunday brunch' },
  ],
};

export const about = {
  label: 'About the place',
  title: 'A room built <em>around a fire.</em>',
  intro: 'Olive & Ember opened in 2019 in an old cork warehouse on Carrer del Rec. The idea was simple: one wood-fired oven, food that is shared, and evenings nobody wants to end.',
  image: longTable,
  imageAlt: 'Long candlelit table set for dinner',
  chapters: [
    {
      label: 'The fire',
      title: 'Lit at 16:00, <em>out after midnight.</em>',
      text: 'The oven was built by hand from Catalan clay brick. We burn oak for heat and olive wood for flavour, about 60 kg a night. There is no gas line in the kitchen: if it does not fit on the fire, it is not on the menu.',
      image: ovenArch,
      imageAlt: 'The arched mouth of the wood-fired oven',
    },
    {
      label: 'The oil and the bread',
      title: 'One grove, <em>one starter.</em>',
      text: 'Our olive oil comes from a single Arbequina grove near Gratallops in Priorat, pressed in October and delivered in 20-litre tins. The sourdough starter is older than the restaurant and the bread goes into the embers at 17:00, every day we are open.',
      image: oil,
      imageAlt: 'Olive oil, bread and olives on a dark table',
    },
    {
      label: 'The room',
      title: 'Brick, candles <em>and a long table.</em>',
      text: '64 seats in two rooms, a bar by the oven and one long table for groups up to 16. The back room hosts the music: guitar on Wednesdays, jazz on Fridays, karaoke late on Saturdays.',
      image: roomCandle,
      imageAlt: 'Candle on a table in the dim dining room',
    },
  ],
  producers: [
    { name: 'Olive oil', where: 'Single grove near Gratallops, Priorat', what: 'Arbequina, pressed every October' },
    { name: 'Fish', where: 'Fish market of Arenys de Mar', what: 'Sea bream, prawns and anchovies, bought at 7:00' },
    { name: 'Lamb', where: 'Farms in the Pyrenees, Lleida', what: 'Grass-fed lamb, whole animals' },
    { name: 'Vegetables', where: 'Mercat de Santa Caterina, 5 min away', what: 'Tomatoes, peppers and herbs, every morning' },
    { name: 'Wine', where: 'Small cellars in Priorat and Penedès', what: '24 wines, 8 by the glass' },
    { name: 'Coffee', where: 'A roaster in Gràcia', what: 'Single-origin espresso' },
  ],
  gallery: [
    { image: roomLamps, alt: 'Warm-lit dining room with hanging lamps' },
    { image: tableCandle, alt: 'Candle and a small vase on a dark wooden table' },
    { image: roomFlowers, alt: 'Round table with candles and dried flowers' },
    { image: longTable, alt: 'Long table set for a group dinner' },
  ],
  numbers: [
    { value: '2019', text: 'opened on Carrer del Rec' },
    { value: '64', text: 'seats in two rooms' },
    { value: '60 kg', text: 'of oak and olive wood a night' },
    { value: '16', text: 'guests at the long table' },
  ],
};

export const contacts = {
  label: 'Contacts',
  title: 'Carrer del Rec, <em>42.</em>',
  intro: 'In El Born, a block from Santa Maria del Mar. Look for the warm light and the smell of wood smoke.',
  hours: [
    { days: 'Monday', time: 'Closed', dows: [1] },
    { days: 'Tuesday – Thursday', time: '18:00 – 23:30', dows: [2, 3, 4] },
    { days: 'Friday – Saturday', time: '13:00 – 01:00', dows: [5, 6] },
    { days: 'Sunday', time: '11:00 – 17:00', dows: [0] },
  ],
  hoursShort: ['Tue–Thu 18:00–23:30', 'Fri–Sat 13:00–01:00', 'Sun 11:00–17:00', 'Mon closed'],
  address: {
    line1: 'Carrer del Rec 42',
    line2: '08003 Barcelona, Spain',
    mapUrl: 'https://www.openstreetmap.org/?mlat=41.38472&mlon=2.18263#map=18/41.38472/2.18263',
    embed: 'https://www.openstreetmap.org/export/embed.html?bbox=2.1786%2C41.3828%2C2.1866%2C41.3866&layer=mapnik&marker=41.38472%2C2.18263',
  },
  gettingHere: [
    { icon: 'train', title: 'Metro', text: 'L4 Jaume I or Barceloneta, 5 minutes on foot.' },
    { icon: 'bike', title: 'Bicing', text: 'Station on Passeig del Born, 2 minutes away.' },
    { icon: 'car', title: 'Parking', text: 'Parking Pla de Palau, 6 minutes. El Born is mostly pedestrian.' },
  ],
  notes: [
    { title: 'Groups', text: 'The long table seats up to 16. For 9+ guests we suggest a sharing menu from €42 per person.' },
    { title: 'Allergies', text: 'Every dish lists its allergens. Tell us when you book and the kitchen will adapt.' },
    { title: 'Late tables', text: 'We hold your table for 20 minutes. Running late? Send us a WhatsApp.' },
  ],
};

export const reservation = {
  label: 'Reservation',
  title: 'Pull up <em>a chair.</em>',
  intro: 'Choose the evening, the party size and a time. Each day shows what is happening that night. We confirm by SMS within 15 minutes and hold the table for 20 minutes.',
  days: 21,
  guests: ['1', '2', '3', '4', '5', '6', '7', '8+'],
  occasions: ['Dinner', 'Birthday', 'Date night', 'Business', 'Celebration'],
  success: {
    title: 'Table <em>requested.</em>',
    text: 'Thank you! We will confirm by SMS within 15 minutes.',
  },
};

export const demoNote = 'This is a portfolio demo: the form shows how booking works, but no request is sent.';

export const pages = {
  menu: {
    title: 'Menu',
    description: 'The Olive & Ember menu: 34 Mediterranean dishes from the wood fire with full ingredients and allergens, hand-made pasta, desserts, Priorat wines and vermut.',
    heading: 'The <em>menu.</em>',
    intro: 'Thirty-four dishes, eleven of them from the oak fire. Tap any dish to see every ingredient, allergens and how long it spends on the fire.',
  },
  qr: {
    title: 'QR Menu',
    description: 'Olive & Ember table menu for your phone: starters, dishes from the fire, pasta, desserts and drinks with prices, allergens and ingredients. Barcelona, El Born.',
  },
  reservation: {
    title: 'Book a Table',
    description: 'Book a table at Olive & Ember in El Born, Barcelona: pick the evening, see the music or tasting that night, choose guests and time. SMS confirmation in 15 min.',
  },
  events: {
    title: 'Events & Weekly Program',
    description: 'Acoustic music on Wednesdays, jazz on Fridays, karaoke on Saturdays, wine tastings and Sunday brunch at Olive & Ember, Barcelona. Plus special dates to book.',
    heading: 'Every evening <em>sounds different.</em>',
    intro: 'Six evenings a week, six different nights, and a few special dates a month. Pick the night you like and book a table for it.',
  },
  about: {
    title: 'About Us',
    description: 'Olive & Ember is a wood-fired Mediterranean restaurant in an old cork warehouse in El Born, Barcelona: one oak fire, olive oil from Priorat, bread baked daily.',
  },
  contacts: {
    title: 'Contacts & Hours',
    description: 'Olive & Ember, Carrer del Rec 42, El Born, Barcelona: open Tuesday to Sunday, 5 minutes from Jaume I metro. Phone, WhatsApp, map, delivery and group bookings.',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'This page of Olive & Ember has gone up in smoke. Go back to the home page, open the menu, see what is on this week or book a table in El Born, Barcelona.',
  },
};
