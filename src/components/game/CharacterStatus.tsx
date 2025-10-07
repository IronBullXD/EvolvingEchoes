import type { Character } from '@/lib/game-types';
import { Progress } from '@/components/ui/progress';
import { User, Heart, Shield, Star } from 'lucide-react';

type CharacterStatusProps = {
  character: Character;
};

export default function CharacterStatus({ character }: CharacterStatusProps) {
  return (
    <div data-sidebar="group" className="p-2">
      <div data-sidebar="group-label" className="flex items-center gap-2">
        <User className="text-muted-foreground" />
        <span className="text-sm font-medium">Character</span>
      </div>
      <div
        data-sidebar="group-content"
        className="flex flex-col gap-4 mt-2 text-sm"
      >
        <div>
          <h3 className="font-bold text-lg font-headline text-foreground">
            {character.name}
          </h3>
          <p className="text-muted-foreground capitalize">
            {character.gender} &bull; {character.origin.replace(/_/g, ' ')}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-muted-foreground">
              <Heart className="text-red-500 fill-current" /> HP
            </span>
            <span>
              {character.hp} / {character.maxHp}
            </span>
          </div>
          <Progress
            value={(character.hp / character.maxHp) * 100}
            className="h-2 [&>div]:bg-red-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-muted-foreground">
              <Shield className="text-blue-500 fill-current" /> Class
            </span>
            <span>{character.class}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-muted-foreground">
              <Star className="text-yellow-500 fill-current" /> Level
            </span>
            <span>
              {character.level} (XP: {character.xp})
            </span>
          </div>
          <Progress
            value={character.xp % 100}
            className="h-2 [&>div]:bg-yellow-500"
          />
        </div>
      </div>
    </div>
  );
}
