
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
  {
    id: 'disgraced_noble',
    title: 'Disgraced Noble',
    description:
      'Exiled from your family, you carry a name that is both a blessing and a curse, seeking to reclaim your honor or forge a new destiny.',
  },
  {
    id: 'village_healer',
    title: 'Village Healer',
    description:
      'You were the heart of your small village, using ancient remedies to mend the sick, until a great tragedy forced you onto a new path.',
  },
  {
    id: 'retired_gladiator',
    title: 'Retired Gladiator',
    description:
      'The roar of the crowd was once your world. Now you seek a different kind of glory, one that lasts longer than a fleeting victory.',
  },
  {
    id: 'mysterious_nomad',
    title: 'Mysterious Nomad',
    description:
      "You've wandered the lands for as long as you can remember, your past an enigma even to yourself, with only the road as your companion.",
  },
  {
    id: 'amnesiac_wanderer',
    title: 'Amnesiac Wanderer',
    description:
      'Found with no memory of your past, you carry only a strange token and a sense of profound loss. Your journey is one of self-discovery.',
  },
  {
    id: 'failed_prophet',
    title: 'Failed Prophet',
    description:
      'You once spoke of a grand future that never came to pass, earning you scorn and exile. Now you seek the true meaning of your visions.',
  },
  {
    id: 'runaway_apprentice',
    title: 'Runaway Apprentice',
    description:
      'You fled a demanding and cruel master, taking with you a fragment of their knowledge. You now seek to use it for your own purposes.',
  },
  {
    id: 'cursed_bloodline',
    title: 'Cursed Bloodline',
    description:
      'A dark legacy flows through your veins, granting you strange abilities but also attracting unwanted attention. You fight to control your destiny.',
  },
  {
    id: 'guild_artisan',
    title: 'Guild Artisan',
    description:
      'You were once a master of your craft, but a thirst for adventure led you to trade your tools for a sword. Your skills may still prove useful.',
  },
  {
    id: 'shadowy_spy',
    title: 'Shadowy Spy',
    description:
      'You once moved through the world of secrets and whispers, an agent for a power you no longer serve. Now, you work for yourself.',
  },
];

export const characterClasses = [
  {
    id: 'warrior',
    name: 'Warrior',
    description: 'A master of martial combat, skilled with a variety of weapons.',
  },
  {
    id: 'mage',
    name: 'Mage',
    description: 'A wielder of powerful arcane magic, shaping reality itself.',
  },
  {
    id: 'rogue',
    name: 'Rogue',
    description: 'A master of stealth, subtlety, and precision strikes.',
  },
  {
    id: 'ranger',
    name: 'Ranger',
    description: 'A skilled archer and survivalist, at home in the wilds.',
  },
  {
    id: 'cleric',
    name: 'Cleric',
    description: 'A divine agent, wielding holy power to heal and protect.',
  },
  {
    id: 'barbarian',
    name: 'Barbarian',
    description: 'A ferocious warrior who draws strength from primal rage.',
  },
  {
    id: 'warlock',
    name: 'Warlock',
    description:
      'A spellcaster who derives power from a pact with an otherworldly being.',
  },
  {
    id: 'bard',
    name: 'Bard',
    description:
      'A charismatic performer whose music and words hold magical power.',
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
    quantity: 3,
    description: 'Restores a small amount of health.',
    type: 'consumable',
  },
  {
    id: 'rusty_sword',
    name: 'Rusty Sword',
    quantity: 1,
    description: 'A sword well past its prime.',
    type: 'weapon',
  },
  {
    id: 'gold_coins',
    name: 'Gold Coins',
    quantity: 10,
    description: 'Shiny currency.',
    type: 'currency',
  },
];
