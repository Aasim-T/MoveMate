import { guides } from '../content';

export const categories = [
  { id: 'all', label: 'All places' },
  { id: 'accommodation', label: 'Stays' },
  { id: 'food', label: 'Food' },
  { id: 'local-culture', label: 'Culture' },
];

const entries = [
  ['adyar', 'Adyar', 'accommodation', 0, 63, 75],
  ['anna-nagar', 'Anna Nagar', 'food', 1, 28, 39],
  ['guindy', 'Guindy', 'accommodation', 1, 37, 78],
  ['t-nagar', 'T. Nagar', 'accommodation', 2, 41, 47],
  ['mylapore', 'Mylapore', 'local-culture', 1, 67, 43],
  ['besant-nagar', 'Besant Nagar', 'local-culture', 2, 77, 72],
  ['velachery', 'Velachery', 'food', 2, 53, 81],
];

export const places = entries.map(([id, area, category, listing, x, y]) => {
  const [, name, , description, detail] = guides[category].cards[listing];
  return { id, area, category, name, description: description.replaceAll(' · ', '. '), detail, x, y };
});
