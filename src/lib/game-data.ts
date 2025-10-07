import type { GameItem, Location } from './game-types';

export const originStories = [
  {
    id: 'mercenary',
    title: 'Hardened Mercenary',
    description:
      'You have seen countless battles, fighting for anyone who pays. Your past is a tapestry of conflict and coin.',
  },
  {
    id: 'sole_survivor',
    title: 'Sole Survivor',
    description:
      'Your home was lost to a forgotten calamity. You wander the lands, a ghost of the past seeking a future.',
  },
  {
    id: 'arcane_scholar',
    title: 'Arcane Scholar',
    description:
      "Drawn from the quiet halls of a remote academy, you seek to understand the world's deepest secrets.",
  },
  {
    id: 'street_urchin',
    title: 'Cunning Street Urchin',
    description:
      'You grew up in the alleys of a sprawling city, surviving on your wits and nimble fingers.',
  },
];

export const locations: Location[] = [
  {
    id: 'elderwood',
    name: 'Elderwood Forest',
    description: 'An ancient forest with whispering trees.',
  },
  {
    id: 'stonefall',
    name: 'Stonefall City',
    description: 'A bustling city carved into a mountain.',
  },
  {
    id: 'crystal_caves',
    name: 'The Crystal Caves',
    description: 'Caverns that glitter with eerie light.',
  },
  {
    id: 'ashen_wastes',
    name: 'The Ashen Wastes',
    description: 'A desolate landscape of ash and sorrow.',
  },
];

export const initialInventory: GameItem[] = [
  {
    id: 'health_potion',
    name: 'Health Potion',
    ascii: '[+]',
    quantity: 3,
    description: 'Restores a small amount of health.',
    type: 'consumable',
  },
  {
    id: 'rusty_sword',
    name: 'Rusty Sword',
    ascii: 'o==>-',
    quantity: 1,
    description: 'A sword well past its prime.',
    type: 'weapon',
  },
  {
    id: 'gold_coins',
    name: 'Gold Coins',
    ascii: '($)',
    quantity: 10,
    description: 'Shiny currency.',
    type: 'currency',
  },
];