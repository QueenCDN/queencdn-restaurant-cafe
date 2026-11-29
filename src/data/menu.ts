/**
 * The menu: 5 categories, 34 dishes. Every dish has ingredients and allergens (EU list),
 * so guests can open it and see exactly what is on the plate.
 */
import type { ImageMetadata } from 'astro';
import bread from '../assets/food/olives-bread.jpg';
import burrata from '../assets/food/burrata.jpg';
import burrataPeaches from '../assets/food/burrata-peaches.jpg';
import octopus from '../assets/food/octopus.jpg';
import seaBream from '../assets/food/sea-bream.jpg';
import lamb from '../assets/food/lamb.jpg';
import flatbread from '../assets/food/flatbread.jpg';
import prawns from '../assets/food/fish-platter.jpg';
import sharing from '../assets/food/sharing.jpg';
import pastaNests from '../assets/food/pasta-nests.jpg';
import pastaHands from '../assets/food/pasta-hands.jpg';
import pastaShapes from '../assets/food/pasta-shapes.jpg';
import tiramisu from '../assets/food/tiramisu.jpg';
import negroni from '../assets/food/negroni.jpg';
import wine from '../assets/food/wine.jpg';
import vermut from '../assets/events/vermut.jpg';

export type Tag = 'v' | 'vegan' | 'gf' | 'spicy' | 'share';
export type Allergen = 'gluten' | 'egg' | 'milk' | 'fish' | 'molluscs' | 'crustaceans' | 'nuts' | 'sesame' | 'sulphites' | 'celery' | 'mustard' | 'soy';

export interface Dish {
  id: string;
  name: string;
  desc: string;
  price: number;
  /** Price note, e.g. "for two" or "glass" */
  unit?: string;
  ingredients: string[];
  allergens: Allergen[];
  tags?: Tag[];
  /** How the fire is used, shown with a flame icon */
  fire?: string;
  pairing?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  /** Shown first in the home dish explorer */
  signature?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  note: string;
  image: ImageMetadata;
  imageAlt: string;
  dishes: Dish[];
}

export const tagLabels: Record<Tag, string> = {
  v: 'Vegetarian',
  vegan: 'Vegan',
  gf: 'Gluten-free',
  spicy: 'Spicy',
  share: 'To share',
};

export const allergenLabels: Record<Allergen, string> = {
  gluten: 'Gluten',
  egg: 'Egg',
  milk: 'Milk',
  fish: 'Fish',
  molluscs: 'Molluscs',
  crustaceans: 'Crustaceans',
  nuts: 'Nuts',
  sesame: 'Sesame',
  sulphites: 'Sulphites',
  celery: 'Celery',
  mustard: 'Mustard',
  soy: 'Soy',
};

export const menu: MenuCategory[] = [
  {
    id: 'starters',
    name: 'Starters',
    note: 'Small plates to open the evening. Bread from the embers comes first, always.',
    image: bread,
    imageAlt: 'Ember-baked bread with olives and olive oil',
    dishes: [
      { id: 'ember-bread', name: 'Ember bread & olive oil', desc: 'Sourdough baked in the embers at 17:00, Priorat Arbequina oil, flaky salt', price: 5, ingredients: ['Sourdough', 'Arbequina olive oil', 'Flaky salt', 'Rosemary'], allergens: ['gluten'], tags: ['vegan', 'share'], fire: 'Baked in the embers every afternoon', image: bread, imageAlt: 'Sliced sourdough with olives and a jug of olive oil' },
      { id: 'olives', name: 'Marinated olives', desc: 'Arbequina and gordal olives, orange peel, fennel seeds', price: 4.5, ingredients: ['Arbequina olives', 'Gordal olives', 'Orange peel', 'Fennel seeds', 'Garlic', 'Olive oil'], allergens: [], tags: ['vegan', 'gf'] },
      { id: 'pan-con-tomate', name: 'Pan con tomate', desc: 'Grilled bread rubbed with ripe tomato and garlic', price: 6, ingredients: ['Sourdough', 'Ramallet tomatoes', 'Garlic', 'Olive oil', 'Salt'], allergens: ['gluten'], tags: ['vegan'], fire: 'Toasted over the oak fire' },
      { id: 'padron', name: 'Padrón peppers', desc: 'Blistered on the fire, sea salt. Some are hot, some are not', price: 8, ingredients: ['Padrón peppers', 'Olive oil', 'Sea salt'], allergens: [], tags: ['vegan', 'gf', 'spicy'], fire: '3 min on the hottest part of the grill' },
      { id: 'croquetas', name: 'Jamón croquetas', desc: 'Four creamy croquetas with Iberian ham', price: 9, ingredients: ['Iberian ham', 'Milk', 'Butter', 'Flour', 'Egg', 'Breadcrumbs', 'Nutmeg'], allergens: ['gluten', 'milk', 'egg'] },
      { id: 'burrata', name: 'Burrata & tomatoes', desc: 'Fire-blistered cherry tomatoes, basil oil, ember bread', price: 15, ingredients: ['Burrata from Puglia', 'Cherry tomatoes', 'Basil oil', 'Balsamic', 'Ember bread'], allergens: ['milk', 'gluten', 'sulphites'], tags: ['v', 'share'], fire: 'Tomatoes blistered for 4 min', pairing: 'Cava brut, glass €6', image: burrata, imageAlt: 'Burrata on fire-blistered tomatoes with basil', signature: true },
      { id: 'burrata-peaches', name: 'Burrata, peaches & figs', desc: 'Grilled peaches, figs, pistachio, honey', price: 16, ingredients: ['Burrata', 'Peaches', 'Figs', 'Pistachios', 'Honey', 'Mint'], allergens: ['milk', 'nuts'], tags: ['v', 'gf'], fire: 'Peaches charred over oak', image: burrataPeaches, imageAlt: 'Burrata with grilled peaches and figs' },
      { id: 'anchovies', name: "Anchovies from L'Escala", desc: 'Salted anchovies, butter, toasted bread', price: 12, ingredients: ["L'Escala anchovies", 'Butter', 'Sourdough', 'Lemon zest'], allergens: ['fish', 'milk', 'gluten'] },
    ],
  },
  {
    id: 'fire',
    name: 'From the fire',
    note: 'Cooked over oak and olive wood at around 450 °C. Some dishes take 25 minutes, and they are worth it.',
    image: octopus,
    imageAlt: 'Charred octopus with smoked paprika potatoes',
    dishes: [
      { id: 'octopus', name: 'Charred octopus', desc: 'Smoked paprika potatoes, garlic aioli, lemon', price: 24, ingredients: ['Galician octopus', 'Smoked paprika', 'New potatoes', 'Garlic aioli', 'Arbequina olive oil', 'Lemon', 'Flaky salt', 'Parsley'], allergens: ['molluscs', 'egg'], tags: ['gf'], fire: '12 min on the oak fire after 2 h slow cooking', pairing: 'Priorat white, glass €7', image: octopus, imageAlt: 'Charred octopus tentacles with aioli', signature: true },
      { id: 'sea-bream', name: 'Whole sea bream', desc: 'Lemon, oregano, salsa verde, fire-roasted potatoes', price: 29, ingredients: ['Sea bream from Arenys de Mar', 'Lemon', 'Oregano', 'Salsa verde', 'Potatoes', 'Olive oil'], allergens: ['fish'], tags: ['gf'], fire: '25 min in a grill basket over the embers', pairing: 'Cava brut, glass €6', image: seaBream, imageAlt: 'Whole fish grilling over glowing embers', signature: true },
      { id: 'lamb', name: 'Lamb on the bone', desc: 'Rosemary, honey, ember onions', price: 27, ingredients: ['Pyrenees lamb rack', 'Rosemary', 'Honey', 'Garlic', 'Spring onions', 'Sea salt'], allergens: [], tags: ['gf'], fire: '18 min, rested by the oven', pairing: 'Priorat red, glass €7', image: lamb, imageAlt: 'Grilled lamb chops on a wooden board', signature: true },
      { id: 'secreto', name: 'Iberian pork secreto', desc: 'Romesco, charred spring onions', price: 25, ingredients: ['Iberian pork secreto', 'Romesco (peppers, almonds, hazelnuts, garlic)', 'Spring onions', 'Sherry vinegar'], allergens: ['nuts', 'sulphites'], tags: ['gf'], fire: '8 min, pink in the middle', pairing: 'Priorat red, glass €7' },
      { id: 'prawns', name: 'Grilled red prawns', desc: 'Garlic, chilli, parsley, lots of bread', price: 22, ingredients: ['Red prawns from Palamós', 'Garlic', 'Chilli', 'Parsley', 'Olive oil'], allergens: ['crustaceans'], tags: ['gf', 'spicy'], fire: '4 min over the hottest coals', image: prawns, imageAlt: 'Grilled seafood platter with potatoes and greens' },
      { id: 'aubergine', name: 'Ember-roasted aubergine', desc: 'Tahini, pomegranate, mint', price: 14, ingredients: ['Aubergine', 'Tahini', 'Pomegranate', 'Mint', 'Lemon', 'Sumac'], allergens: ['sesame'], tags: ['vegan', 'gf'], fire: 'Buried in the embers for 30 min', image: sharing, imageAlt: 'Mediterranean sharing plates on a wooden table' },
      { id: 'flatbread', name: 'Flatbread from the oven', desc: 'Tomato, burrata, basil oil', price: 13, ingredients: ['Sourdough dough', 'Tomato', 'Burrata', 'Basil oil', 'Oregano'], allergens: ['gluten', 'milk'], tags: ['v', 'share'], fire: '90 seconds at 450 °C', image: flatbread, imageAlt: 'Flatbread with tomato and basil on a wooden peel' },
      { id: 'beef-rib', name: 'Dry-aged beef rib', desc: '45-day aged rib for two, chimichurri, fire potatoes', price: 68, unit: 'for two', ingredients: ['Galician beef rib (1.1 kg)', 'Chimichurri', 'Potatoes', 'Sea salt'], allergens: ['sulphites'], tags: ['gf', 'share'], fire: '30 min on the fire, carved at the table', pairing: 'Priorat red, bottle €38' },
    ],
  },
  {
    id: 'pasta',
    name: 'Pasta',
    note: 'Made by hand every afternoon at 16:00. Sauces from the fire and the oven.',
    image: pastaNests,
    imageAlt: 'Nests of fresh hand-cut pasta',
    dishes: [
      { id: 'pappardelle', name: 'Pappardelle, slow ragù', desc: 'Beef cheek ragù cooked overnight in the cooling oven', price: 19, ingredients: ['Fresh egg pappardelle', 'Beef cheek', 'Tomato', 'Red wine', 'Carrot', 'Celery', 'Parmesan'], allergens: ['gluten', 'egg', 'milk', 'celery', 'sulphites'], fire: '12 h in the oven as the fire cools', pairing: 'Priorat red, glass €7', image: pastaNests, imageAlt: 'Fresh pappardelle nests on a floured board', signature: true },
      { id: 'tagliatelle', name: 'Tagliatelle & mushrooms', desc: 'Wild mushrooms, thyme, butter, parmesan', price: 17, ingredients: ['Fresh egg tagliatelle', 'Wild mushrooms', 'Thyme', 'Butter', 'Parmesan', 'Garlic'], allergens: ['gluten', 'egg', 'milk'], tags: ['v'], image: pastaHands, imageAlt: 'Hands cutting fresh tagliatelle' },
      { id: 'vongole', name: 'Spaghetti alle vongole', desc: 'Clams, white wine, chilli, parsley', price: 21, ingredients: ['Spaghetti', 'Clams', 'White wine', 'Garlic', 'Chilli', 'Parsley', 'Olive oil'], allergens: ['gluten', 'molluscs', 'sulphites'], tags: ['spicy'] },
      { id: 'ravioli', name: 'Ricotta & lemon ravioli', desc: 'Brown butter, sage, lemon zest', price: 18, ingredients: ['Fresh egg pasta', 'Ricotta', 'Lemon', 'Butter', 'Sage', 'Parmesan'], allergens: ['gluten', 'egg', 'milk'], tags: ['v'], image: pastaShapes, imageAlt: 'Fresh pasta shapes on a blue board' },
      { id: 'orecchiette', name: 'Orecchiette, broccoli & anchovy', desc: 'Charred broccoli, anchovy, chilli, breadcrumbs', price: 16, ingredients: ['Orecchiette', 'Broccoli', 'Anchovies', 'Chilli', 'Garlic', 'Breadcrumbs'], allergens: ['gluten', 'fish'], tags: ['spicy'], fire: 'Broccoli charred on the grill' },
      { id: 'rigatoni', name: 'Rigatoni all’arrabbiata', desc: 'Fire-roasted tomato and chilli sauce', price: 14, ingredients: ['Rigatoni', 'Fire-roasted tomatoes', 'Chilli', 'Garlic', 'Basil', 'Olive oil'], allergens: ['gluten'], tags: ['vegan', 'spicy'], fire: 'Tomatoes roasted in the oven' },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    note: 'Sweet endings, two of them finished on the fire.',
    image: tiramisu,
    imageAlt: 'A slice of tiramisu with cocoa',
    dishes: [
      { id: 'tiramisu', name: 'Tiramisu', desc: 'Mascarpone, espresso, cocoa, made every morning', price: 9, ingredients: ['Mascarpone', 'Savoiardi', 'Espresso', 'Egg', 'Sugar', 'Cocoa', 'Marsala'], allergens: ['milk', 'egg', 'gluten', 'sulphites'], tags: ['v'], pairing: 'Vermut de la casa €5', image: tiramisu, imageAlt: 'Tiramisu slice dusted with cocoa', signature: true },
      { id: 'peaches', name: 'Fire-roasted peaches', desc: 'Honey, thyme, vanilla ice cream', price: 8, ingredients: ['Peaches', 'Honey', 'Thyme', 'Vanilla ice cream'], allergens: ['milk', 'egg'], tags: ['v', 'gf'], fire: 'Roasted in the embers for 10 min' },
      { id: 'crema-catalana', name: 'Crema catalana', desc: 'Burnt sugar crust, lemon and cinnamon', price: 7, ingredients: ['Milk', 'Egg yolks', 'Sugar', 'Lemon peel', 'Cinnamon', 'Corn starch'], allergens: ['milk', 'egg'], tags: ['v', 'gf'], fire: 'Sugar burnt with a hot iron from the fire' },
      { id: 'olive-oil-cake', name: 'Olive oil cake', desc: 'Orange, almond, crème fraîche', price: 8, ingredients: ['Olive oil', 'Flour', 'Orange', 'Almonds', 'Egg', 'Crème fraîche'], allergens: ['gluten', 'egg', 'nuts', 'milk'], tags: ['v'] },
      { id: 'chocolate', name: 'Dark chocolate & sea salt', desc: '70% chocolate, olive oil, sea salt, ember bread crumbs', price: 8, ingredients: ['Dark chocolate 70%', 'Olive oil', 'Sea salt', 'Bread crumbs'], allergens: ['gluten', 'milk', 'soy'], tags: ['v'] },
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    note: 'Catalan vermut, Priorat wines by the glass and a smoked negroni.',
    image: negroni,
    imageAlt: 'Negroni with orange peel',
    dishes: [
      { id: 'smoked-negroni', name: 'Smoked negroni', desc: 'Gin, vermut, bitter, smoked over olive wood', price: 11, ingredients: ['Gin', 'Red vermut', 'Bitter', 'Orange peel', 'Olive-wood smoke'], allergens: ['sulphites'], tags: ['vegan', 'gf'], fire: 'Glass smoked over olive wood', image: negroni, imageAlt: 'Negroni with orange slice', signature: true },
      { id: 'vermut', name: 'Vermut de la casa', desc: 'Reus vermut on ice, olive and orange', price: 5, ingredients: ['Red vermut from Reus', 'Ice', 'Olive', 'Orange'], allergens: ['sulphites'], tags: ['vegan', 'gf'], image: vermut, imageAlt: 'Vermut on ice with orange' },
      { id: 'priorat-red', name: 'Priorat red', desc: 'Garnacha and cariñena, bottle €38', price: 7, unit: 'glass', ingredients: ['Garnacha', 'Cariñena'], allergens: ['sulphites'], tags: ['vegan', 'gf'], image: wine, imageAlt: 'Glasses of red wine' },
      { id: 'priorat-white', name: 'Priorat white', desc: 'Garnacha blanca, bottle €36', price: 7, unit: 'glass', ingredients: ['Garnacha blanca'], allergens: ['sulphites'], tags: ['vegan', 'gf'] },
      { id: 'cava', name: 'Cava brut', desc: 'Penedès, bottle €32', price: 6, unit: 'glass', ingredients: ['Macabeo', 'Xarel·lo', 'Parellada'], allergens: ['sulphites'], tags: ['vegan', 'gf'] },
      { id: 'lemonade', name: 'Rosemary lemonade', desc: 'Fresh lemons, rosemary syrup, soda', price: 4, ingredients: ['Lemon', 'Rosemary', 'Cane sugar', 'Soda'], allergens: [], tags: ['vegan', 'gf'] },
      { id: 'espresso', name: 'Espresso', desc: 'Single-origin, roasted in Gràcia', price: 2, ingredients: ['Coffee'], allergens: [], tags: ['vegan', 'gf'] },
    ],
  },
];

export const allDishes = menu.flatMap((c) => c.dishes.map((d) => ({ ...d, category: c.id })));
export const findDish = (id: string) => allDishes.find((d) => d.id === id);

/** "€4.5" → "€4.50" */
export const euro = (v: number) => `€${Number.isInteger(v) ? v : v.toFixed(2)}`;
