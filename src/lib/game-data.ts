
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
    description: 'A disciplined master of arms and armor, the Warrior stands as a bulwark on the battlefield, protecting allies and felling foes with unmatched martial prowess.',
    resource: 'Stamina',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--chart-4))',
  },
  {
    id: 'mage',
    name: 'Mage',
    description: 'A student of the arcane, the Mage manipulates the fundamental forces of reality, weaving powerful spells to incinerate enemies and control the elements.',
    resource: 'Mana',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--chart-2))',
  },
  {
    id: 'rogue',
    name: 'Rogue',
    description: 'A master of shadows and subtlety, the Rogue strikes from the darkness with deadly precision, using cunning traps and debilitating poisons to gain the upper hand.',
    resource: 'Energy',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--chart-5))',
  },
  {
    id: 'ranger',
    name: 'Ranger',
    description: 'A peerless hunter and survivalist, the Ranger is one with the wild. They command the loyalty of beasts and strike from afar with unerring accuracy.',
    resource: 'Focus',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--chart-3))',
  },
  {
    id: 'cleric',
    name: 'Cleric',
    description: 'A conduit of divine power, the Cleric can mend grievous wounds, banish undeath, and call upon holy wrath to smite those who oppose their faith.',
    resource: 'Faith',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--accent))',
  },
  {
    id: 'barbarian',
    name: 'Barbarian',
    description: 'A fearsome combatant who channels primal fury into devastating attacks. The Barbarian thrives in the chaos of battle, shrugging off blows that would fell lesser warriors.',
    resource: 'Rage',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--destructive))',
  },
  {
    id: 'warlock',
    name: 'Warlock',
    description: 'Bound by a pact to an otherworldly patron, the Warlock wields eldritch power that is both a gift and a curse, bending forbidden magic to their will.',
    resource: 'Soul Essence',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(var(--primary))',
  },
  {
    id: 'bard',
    name: 'Bard',
    description: 'A weaver of words and music, the Bard inspires allies with heroic tales and demoralizes enemies with cutting wit. Their magic is as versatile as their repertoire.',
    resource: 'Inspiration',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(250 80% 60%)',
  },
  {
    id: 'paladin',
    name: 'Paladin',
    description: 'A holy warrior bound by an oath to smite evil and protect the innocent. The Paladin is a beacon of hope, combining martial prowess with divine magic.',
    resource: 'Conviction',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(50 90% 50%)',
  },
  {
    id: 'chronomancer',
    name: 'Chronomancer',
    description: 'An esoteric spellcaster who peers into the streams of time. The Chronomancer can subtly bend moments, glimpse potential futures, and exploit temporal paradoxes in battle.',
    resource: 'Temporal Flux',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(180 70% 50%)',
  },
  {
    id: 'blood_knight',
    name: 'Blood Knight',
    description: 'A grim warrior who uses forbidden hemomancy to turn their own life force into a weapon. They can deliver devastating blows and withstand incredible punishment, at a great personal cost.',
    resource: 'Vitality',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(0 60% 45%)',
  },
  {
    id: 'dreamweaver',
    name: 'Dreamweaver',
    description: 'A psychic artist who shapes reality through illusions and mental projections. The Dreamweaver can create phantoms, manipulate emotions, and trap foes in waking nightmares.',
    resource: 'Clarity',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(270 70% 70%)',
  },
  {
    id: 'alchemist',
    name: 'Alchemist',
    description: 'A master of concoctions and contraptions. The Alchemist uses a satchel of volatile reagents and clever devices to control the battlefield with explosive results and potent elixirs.',
    resource: 'Catalysts',
    hpColor: 'hsl(var(--chart-1))',
    resourceColor: 'hsl(110 60% 50%)',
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
