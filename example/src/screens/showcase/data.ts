export interface Option {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tint: string;
  price: number;
  kind: 'drink' | 'food';
}

export interface Favorite {
  id: string;
  title: string;
  items: string;
  emoji: string;
  tint: string;
  total: number;
}

export interface CartLine {
  id: string;
  name: string;
  details: string;
  emoji: string;
  tint: string;
  quantity: number;
  price: number;
}

export interface AddedLine {
  name: string;
  details: string;
  total: number;
}

export const featured: Product = {
  id: 'maple-pecan',
  name: 'Maple Pecan Latte',
  description: 'Espresso, steamed milk, maple syrup and toasted pecan',
  emoji: '🍂',
  tint: '#F6E3D3',
  price: 5.2,
  kind: 'drink',
};

export const products: Product[] = [
  {
    id: 'flat-white',
    name: 'Flat White',
    description: 'Double ristretto with silky microfoam',
    emoji: '☕',
    tint: '#F1E6DA',
    price: 3.8,
    kind: 'drink',
  },
  {
    id: 'matcha',
    name: 'Matcha Latte',
    description: 'Ceremonial matcha whisked to order',
    emoji: '🍵',
    tint: '#E4EEDD',
    price: 4.6,
    kind: 'drink',
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    description: 'Laminated by hand, baked this morning',
    emoji: '🥐',
    tint: '#F7EACB',
    price: 2.9,
    kind: 'food',
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    description: 'Steeped for 18 hours, served over ice',
    emoji: '🧊',
    tint: '#E1EAF2',
    price: 4.2,
    kind: 'drink',
  },
];

export const sizes: Option[] = [
  { id: 'small', label: 'Small', price: 0 },
  { id: 'medium', label: 'Medium', price: 0.5 },
  { id: 'large', label: 'Large', price: 1 },
];

export const milks: Option[] = [
  { id: 'whole', label: 'Whole', price: 0 },
  { id: 'oat', label: 'Oat', price: 0.4 },
  { id: 'almond', label: 'Almond', price: 0.4 },
];

export const drinkExtras: Option[] = [
  { id: 'shot', label: 'Extra shot', price: 0.7 },
  { id: 'vanilla', label: 'Vanilla syrup', price: 0.5 },
  { id: 'decaf', label: 'Make it decaf', price: 0 },
];

export const foodExtras: Option[] = [
  { id: 'warm', label: 'Warm it up', price: 0 },
  { id: 'jam', label: 'Butter and jam', price: 0.6 },
];

export const noteSuggestions: Option[] = [
  { id: 'hot', label: 'Extra hot', price: 0 },
  { id: 'ice', label: 'Light ice', price: 0 },
  { id: 'lid', label: 'No lid', price: 0 },
  { id: 'name', label: 'Write my name', price: 0 },
];

export const favorites: Favorite[] = [
  {
    id: 'morning',
    title: 'Morning usual',
    items: 'Flat White, Butter Croissant',
    emoji: '☕',
    tint: '#F1E6DA',
    total: 12.4,
  },
  {
    id: 'afternoon',
    title: 'Afternoon treat',
    items: 'Cold Brew, Banana Bread',
    emoji: '🍌',
    tint: '#F7EFCB',
    total: 9.8,
  },
];

export const cart: CartLine[] = [
  {
    id: '1',
    name: 'Flat White',
    details: 'Medium, oat milk',
    emoji: '☕',
    tint: '#F1E6DA',
    quantity: 2,
    price: 4.7,
  },
  {
    id: '2',
    name: 'Matcha Latte',
    details: 'Large, almond milk',
    emoji: '🍵',
    tint: '#E4EEDD',
    quantity: 1,
    price: 6,
  },
  {
    id: '3',
    name: 'Butter Croissant',
    details: 'Warmed up',
    emoji: '🥐',
    tint: '#F7EACB',
    quantity: 3,
    price: 2.9,
  },
  {
    id: '4',
    name: 'Cold Brew',
    details: 'Large, light ice',
    emoji: '🧊',
    tint: '#E1EAF2',
    quantity: 1,
    price: 5.2,
  },
  {
    id: '5',
    name: 'Cappuccino',
    details: 'Small, whole milk',
    emoji: '☕',
    tint: '#F1E6DA',
    quantity: 2,
    price: 3.6,
  },
  {
    id: '6',
    name: 'Cinnamon Bun',
    details: 'Extra icing',
    emoji: '🍥',
    tint: '#F6E3D3',
    quantity: 2,
    price: 3.4,
  },
  {
    id: '7',
    name: 'Maple Pecan Latte',
    details: 'Medium, oat milk',
    emoji: '🍂',
    tint: '#F6E3D3',
    quantity: 1,
    price: 6.1,
  },
  {
    id: '8',
    name: 'Espresso',
    details: 'Double',
    emoji: '☕',
    tint: '#EDE3DA',
    quantity: 1,
    price: 2.6,
  },
  {
    id: '9',
    name: 'Banana Bread',
    details: 'Toasted, salted butter',
    emoji: '🍌',
    tint: '#F7EFCB',
    quantity: 1,
    price: 3.2,
  },
  {
    id: '10',
    name: 'Iced Americano',
    details: 'Large',
    emoji: '🧊',
    tint: '#E1EAF2',
    quantity: 2,
    price: 3.9,
  },
  {
    id: '11',
    name: 'Chai Latte',
    details: 'Medium, oat milk',
    emoji: '🫖',
    tint: '#F3E4D6',
    quantity: 1,
    price: 4.8,
  },
  {
    id: '12',
    name: 'Avocado Toast',
    details: 'Sourdough, chili flakes',
    emoji: '🥑',
    tint: '#E4EEDD',
    quantity: 1,
    price: 7.5,
  },
  {
    id: '13',
    name: 'Blueberry Muffin',
    details: 'Warmed up',
    emoji: '🫐',
    tint: '#E6E4F2',
    quantity: 2,
    price: 3.1,
  },
  {
    id: '14',
    name: 'Hot Chocolate',
    details: 'Small, whipped cream',
    emoji: '🍫',
    tint: '#EDE3DA',
    quantity: 1,
    price: 4.1,
  },
  {
    id: '15',
    name: 'Orange Juice',
    details: 'Freshly squeezed',
    emoji: '🍊',
    tint: '#FBE7D2',
    quantity: 2,
    price: 4.4,
  },
  {
    id: '16',
    name: 'Ham and Cheese Toastie',
    details: 'Dijon mustard',
    emoji: '🥪',
    tint: '#F7EACB',
    quantity: 1,
    price: 6.8,
  },
  {
    id: '17',
    name: 'Cortado',
    details: 'Whole milk',
    emoji: '☕',
    tint: '#F1E6DA',
    quantity: 1,
    price: 3.4,
  },
  {
    id: '18',
    name: 'Granola Bowl',
    details: 'Greek yogurt, honey',
    emoji: '🥣',
    tint: '#F3E4D6',
    quantity: 1,
    price: 6.2,
  },
  {
    id: '19',
    name: 'Strawberry Smoothie',
    details: 'Banana, oat milk',
    emoji: '🍓',
    tint: '#FBE1E1',
    quantity: 1,
    price: 5.6,
  },
  {
    id: '20',
    name: 'Almond Croissant',
    details: 'Double baked',
    emoji: '🥐',
    tint: '#F7EACB',
    quantity: 2,
    price: 3.8,
  },
  {
    id: '21',
    name: 'Mocha',
    details: 'Large, extra shot',
    emoji: '🍫',
    tint: '#EDE3DA',
    quantity: 1,
    price: 5.9,
  },
  {
    id: '22',
    name: 'Sparkling Water',
    details: 'Lemon slice',
    emoji: '🍋',
    tint: '#F7EFCB',
    quantity: 3,
    price: 2.2,
  },
];

export const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);

export const cartTotal = cart.reduce(
  (sum, line) => sum + line.quantity * line.price,
  0
);
