
import type { Character } from '@/lib/game-types';
import { User, Heart, Shield, Star } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

type CharacterStatusProps = {
  character: Character;
};

export default function CharacterStatus({ character }: CharacterStatusProps) {
  const hpPercentage = (character.hp / character.maxHp) * 100;
  const xpPercentage = character.xp % 100;
  const resourcePercentage = (character.resource / character.maxResource) * 100;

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

        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span
                className="flex items-center gap-1.5"
                style={{ color: character.hpColor }}
              >
                <Heart className="w-3 h-3" />
                HP
              </span>
              <span>
                {character.hp} / {character.maxHp}
              </span>
            </div>
            <Progress
              value={hpPercentage}
              className="h-2"
              style={{ '--color-indicator': character.hpColor } as React.CSSProperties}
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span
                className="flex items-center gap-1.5"
                style={{ color: character.resourceColor }}
              >
                <Shield className="w-3 h-3" />
                {character.resourceName}
              </span>
              <span>
                {character.resource} / {character.maxResource}
              </span>
            </div>
            <Progress
              value={resourcePercentage}
              className="h-2"
              style={
                {
                  '--color-indicator': character.resourceColor,
                } as React.CSSProperties
              }
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Star className="w-3 h-3 text-yellow-400" />
                XP to Level {character.level + 1}
              </span>
              <span>{character.xp % 100} / 100</span>
            </div>
            <Progress value={xpPercentage} className="h-2" />
          </div>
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
            <span>{character.level}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
