import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Shield,
  Sword,
  Gem,
  User,
  Minus,
  Sparkles,
  Footprints,
} from 'lucide-react';
import React from 'react';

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

type EquipmentPanelProps = {
  items: GameItem[];
};

const equipmentSlots = [
  { id: 'head', name: 'Head', icon: <HelmetIcon className="h-5 w-5" /> },
  {
    id: 'torso',
    name: 'Torso',
    icon: <User className="h-5 w-5" />,
  },
  { id: 'hands', name: 'Hands', icon: <GlovesIcon className="h-5 w-5" /> },
  { id: 'legs', name: 'Legs', icon: <Minus className="h-5 w-5 rotate-90" /> },
  { id: 'feet', name: 'Feet', icon: <Footprints className="h-5 w-5" /> },
  { id: 'weapon', name: 'Weapon', icon: <Sword className="h-5 w-5" /> },
  { id: 'accessory', name: 'Accessory', icon: <Sparkles className="h-5 w-5" /> },
];

export default function EquipmentPanel({ items }: EquipmentPanelProps) {
  return (
    <div className="mt-4 text-sm">
      <TooltipProvider>
        <div className="space-y-4">
          {equipmentSlots.map((slot) => {
            const equippedItem = items.find((item) => item.type === slot.id);
            return (
              <div key={slot.id} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-muted/50 rounded-md border">
                  <div className="text-muted-foreground">{slot.icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-medium text-muted-foreground">
                    {slot.name}
                  </h4>
                  {equippedItem ? (
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <p className="font-semibold cursor-pointer hover:underline">
                          {equippedItem.name}
                        </p>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{equippedItem.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  ) : (
                    <p className="text-muted-foreground/70 italic">Empty</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}
