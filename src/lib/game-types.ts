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
};

export type GameItem = {
    id: string;
    name: string;
    ascii: string;
    quantity: number;
    description: string;
}

export type Location = {
    id: string;
    name: string;
    description: string;
}
