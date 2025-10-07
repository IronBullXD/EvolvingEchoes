
'use client';

import type { Location } from '@/lib/game-types';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Map, Compass } from 'lucide-react';

type WorldMapProps = {
  locations: Location[];
  onLocationSelect: (location: Location) => void;
};

export default function WorldMap({
  locations,
  onLocationSelect,
}: WorldMapProps) {
  return (
    <div data-sidebar="group" className="p-2">
      <div data-sidebar="group-label" className="flex items-center gap-2">
        <Map className="text-muted-foreground" />
        <span className="text-sm font-medium">World Map</span>
      </div>
      <div data-sidebar="group-content" className="mt-2 flex flex-col gap-1">
        <div className="aspect-square w-full bg-muted rounded-md flex items-center justify-center mb-2">
          <Map className="w-1/2 h-1/2 text-muted-foreground" />
        </div>
        {locations.map((loc) => (
          <Button
            key={loc.id}
            variant="ghost"
            className="justify-start text-left h-auto text-sm"
            onClick={() => onLocationSelect(loc)}
          >
            <Compass className="mr-2 h-4 w-4" />
            {loc.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
