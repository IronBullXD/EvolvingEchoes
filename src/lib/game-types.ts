
export type Character = {
  name: string;
  gender: 'male' | 'female' | 'non-binary';
  origin: string;
  class: string;
  subclass?: string;
  hp: number;
  maxHp: number;
  xp: number;
  level: number;
  resource: number;
  maxResource: number;
  resourceName: string;
  hpColor: string;
  resourceColor: string;
};

export type ItemType =
  | 'weapon'
  | 'head'
  | 'shoulders'
  | 'torso'
  | 'hands'
  | 'legs'
  | 'feet'
  | 'accessory'
  | 'consumable'
  | 'currency'
  | 'key';

export type GameItem = {
  id: string;
  name: string;
  quantity: number;
  description: string;
  type: ItemType;
};

export type Location = {
  id: string;
  name: string;
  description: string;
};
