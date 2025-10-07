import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Shield, Sword, Gem } from 'lucide-react';

type EquipmentPanelProps = {
  items: GameItem[];
};

const equipmentSlots = [
  { id: 'weapon', name: 'Weapon', icon: <Sword className="h-5 w-5" /> },
  { id: 'armor', name: 'Armor', icon: <Shield className="h-5 w-5" /> },
  { id: 'accessory', name: 'Accessory', icon: <Gem className="h-5 w-5" /> },
];

const itemIcons: { [key: string]: React.ReactNode } = {
  weapon: <Sword className="h-6 w-6" />,
  armor: <Shield className="h-6 w-6" />,
  accessory: <Gem className="h-6 w-6" />,
};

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
