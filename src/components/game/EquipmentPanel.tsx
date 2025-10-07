import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Shield, Sword, Gem, HeartPulse } from 'lucide-react';

type EquipmentPanelProps = {
  items: GameItem[];
};

const equipmentSlots = [
  { id: 'weapon', name: 'Weapon', icon: <Sword className="h-6 w-6" /> },
  { id: 'armor', name: 'Armor', icon: <Shield className="h-6 w-6" /> },
  { id: 'accessory', name: 'Accessory', icon: <Gem className="h-6 w-6" /> },
];

const itemIcons: { [key: string]: React.ReactNode } = {
  weapon: <Sword className="h-8 w-8" />,
  armor: <Shield className="h-8 w-8" />,
  accessory: <Gem className="h-8 w-8" />,
  default: <HeartPulse className="h-8 w-8" />,
};

export default function EquipmentPanel({ items }: EquipmentPanelProps) {
  return (
    <div className="mt-4 text-sm">
      <TooltipProvider>
        <div className="space-y-4">
          {equipmentSlots.map((slot) => {
            const equippedItem = items.find((item) => item.type === slot.id);
            return (
              <div key={slot.id}>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">
                  {slot.name}
                </h4>
                {equippedItem ? (
                  <Tooltip delayDuration={0}>
                    <TooltipTrigger asChild>
                      <div className="relative flex h-16 w-16 items-center justify-center bg-muted/50 rounded-md hover:bg-muted cursor-pointer transition-colors">
                        <div className="text-2xl font-code select-none">
                          {itemIcons[equippedItem.type] || itemIcons.default}
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-bold">{equippedItem.name}</p>
                      <p>{equippedItem.description}</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center bg-muted/20 rounded-md border-2 border-dashed">
                    <div className="text-muted-foreground/50">{slot.icon}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}
