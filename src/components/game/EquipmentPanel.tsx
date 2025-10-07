import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Shield } from 'lucide-react';

type EquipmentPanelProps = {
  items: GameItem[];
};

const equipmentSlots = [
  { id: 'weapon', name: 'Weapon' },
  { id: 'armor', name: 'Armor' },
  { id: 'accessory', name: 'Accessory' },
];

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
                        <span className="text-2xl font-code select-none">
                          {equippedItem.ascii}
                        </span>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-bold">{equippedItem.name}</p>
                      <p>{equippedItem.description}</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center bg-muted/20 rounded-md border-2 border-dashed">
                    <Shield className="h-6 w-6 text-muted-foreground/50" />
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