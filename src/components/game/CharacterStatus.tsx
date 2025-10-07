import type { Character } from '@/lib/game-types';
import { User, Heart, Shield, Star } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { PolarGrid, RadialBar, RadialBarChart } from 'recharts';

type CharacterStatusProps = {
  character: Character;
};

export default function CharacterStatus({ character }: CharacterStatusProps) {
  const hpChartData = [
    {
      name: 'HP',
      value: (character.hp / character.maxHp) * 100,
      fill: 'hsl(var(--red))',
    },
  ];

  const xpChartData = [
    {
      name: 'XP',
      value: character.xp % 100,
      fill: 'hsl(var(--yellow))',
    },
  ];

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
        <div className="flex justify-around">
          <ChartContainer
            config={{}}
            className="w-24 h-24"
          >
            <RadialBarChart
              data={hpChartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={32}
              outerRadius={40}
              barSize={10}
              cy="50%"
            >
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                className="fill-muted"
              />
              <RadialBar
                dataKey="value"
                background={{ fill: 'hsla(var(--muted))' }}
                cornerRadius={5}
              />
            </RadialBarChart>
          </ChartContainer>
          <ChartContainer
            config={{}}
            className="w-24 h-24"
          >
            <RadialBarChart
              data={xpChartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={32}
              outerRadius={40}
              barSize={10}
              cy="50%"
            >
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                className="fill-muted"
              />
              <RadialBar
                dataKey="value"
                background={{ fill: 'hsla(var(--muted))' }}
                cornerRadius={5}
              />
            </RadialBarChart>
          </ChartContainer>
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
        </div>
      </div>
    </div>
  );
}
