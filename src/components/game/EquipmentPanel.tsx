import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Sword,
  User,
  Sparkles,
  Footprints,
  Shield,
  Gem,
} from 'lucide-react';
import React from 'react';
import { cn } from '@/lib/utils';

// A simple helmet icon as lucide-react doesn't have one.
const HelmetIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
    <path d="M12 15v4" />
    <path d="M8 19h8" />
  </svg>
);

// A simple gloves icon
const GlovesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 16.22V9.33a2.5 2.5 0 0 1 2.5-2.5h0A2.5 2.5 0 0 1 12 9.33v6.9" />
    <path d="M12 16.22V9.33a2.5 2.5 0 0 1 2.5-2.5h0A2.5 2.5 0 0 1 17 9.33v6.9" />
    <path d="M7 14.5v-1.86a2.5 2.5 0 0 1 2.5-2.5h0A2.5 2.5 0 0 1 12 12.5v1.86" />
    <path d="M12 14.5v-1.86a2.5 2.5 0 0 1 2.5-2.5h0A2.5 2.5 0 0 1 17 12.5v1.86" />
    <path d="M16 18H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2z" />
  </svg>
);

// A simple pants icon
const PantsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 18V6l-2-2" />
    <path d="M15 18V6l2-2" />
    <path d="M9 6h6" />
    <path d="M9 18h6" />
    <path d="M12 6V2" />
  </svg>
);

type EquipmentPanelProps = {
  items: GameItem[];
};

const equipmentSlots = [
  { id: 'head', name: 'Head', icon: <HelmetIcon className="h-5 w-5" />, grid: 'col-start-2 row-start-1' },
  { id: 'shoulders', name: 'Shoulders', icon: <User className="h-5 w-5" />, grid: 'col-start-1 row-start-2' },
  { id: 'torso', name: 'Torso', icon: <User className="h-5 w-5" />, grid: 'col-start-2 row-start-2' },
  { id: 'accessory', name: 'Accessory', icon: <Sparkles className="h-5 w-5" />, grid: 'col-start-3 row-start-2' },
  { id: 'hands', name: 'Hands', icon: <GlovesIcon className="h-5 w-5" />, grid: 'col-start-1 row-start-3' },
  { id: 'legs', name: 'Legs', icon: <PantsIcon className="h-5 w-5" />, grid: 'col-start-2 row-start-3' },
  { id: 'weapon', name: 'Weapon', icon: <Sword className="h-5 w-5" />, grid: 'col-start-3 row-start-3' },
  { id: 'feet', name: 'Feet', icon: <Footprints className="h-5 w-5" />, grid: 'col-start-2 row-start-4' },
];

export default function EquipmentPanel({ items }: EquipmentPanelProps) {
  return (
    <div className="text-sm">
      <TooltipProvider>
        <div className="grid grid-cols-3 grid-rows-4 gap-2" style={{ height: '280px' }}>
          {equipmentSlots.map((slot) => {
            const equippedItem = items.find((item) => item.type === slot.id);
            return (
              <div key={slot.id} className={cn('flex items-center justify-center', slot.grid)}>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div className={cn(
                      "flex h-14 w-14 items-center justify-center bg-muted/50 rounded-md border cursor-pointer"
                    )}>
                      {equippedItem ? (
                        itemIcons[equippedItem.type] || itemIcons.default
                      ) : (
                        <div className="text-muted-foreground">{slot.icon}</div>
                      )}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <h4 className="font-bold">{slot.name}</h4>
                    {equippedItem ? (
                      <>
                        <p>{equippedItem.name}</p>
                        <p className='text-xs text-muted-foreground'>{equippedItem.description}</p>
                      </>
                    ) : (
                      <p className="text-muted-foreground/70 italic">Empty</p>
                    )}
                  </TooltipContent>
                </Tooltip>
              </div>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}

const itemIcons: { [key: string]: React.ReactNode } = {
  weapon: <Sword className="h-6 w-6" />,
  head: <HelmetIcon className="h-6 w-6" />,
  shoulders: <User className="h-6 w-6" />,
  torso: <Shield className="h-6 w-6" />,
  hands: <GlovesIcon className="h-6 w-6" />,
  legs: <PantsIcon className="h-6 w-6" />,
  feet: <Footprints className="h-6 w-6" />,
  accessory: <Sparkles className="h-6 w-6" />,
  default: <Gem className="h-6 w-6" />,
};
