import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Gem, HeartPulse, Key, Sword, Coins } from 'lucide-react';

type InventoryProps = {
  items: GameItem[];
};

const itemIcons: { [key: string]: React.ReactNode } = {
  consumable: <HeartPulse className="h-6 w-6 text-red-400" />,
  weapon: <Sword className="h-6 w-6 text-blue-400" />,
  currency: <Coins className="h-6 w-6 text-yellow-400" />,
  key: <Key className="h-6 w-6 text-gray-400" />,
  default: <Gem className="h-6 w-6 text-purple-400" />,
};

export default function Inventory({ items }: InventoryProps) {
  const gridCells = Array(20).fill(null); // Create a 5x4 grid

  return (
    <div className="mt-4 text-sm">
      {items.length === 0 ? (
        <div className="flex items-center justify-center h-full border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground p-8">Your pockets are empty.</p>
        </div>
      ) : (
        <TooltipProvider>
          <div className="grid grid-cols-5 gap-2 border-2 border-dashed p-2 rounded-lg">
            {items.map((item, index) => (
              <Tooltip key={item.id} delayDuration={0}>
                <TooltipTrigger asChild>
                  <div className="relative aspect-square flex items-center justify-center bg-muted/50 rounded-md hover:bg-muted cursor-pointer transition-colors">
                    <div className="text-2xl font-code select-none">
                       {itemIcons[item.type] || itemIcons.default}
                    </div>
                    {item.quantity > 1 && (
                      <span className="absolute bottom-1 right-1 text-xs font-bold bg-background/70 px-1.5 py-0.5 rounded-full">
                        {item.quantity}
                      </span>
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-bold">{item.name}</p>
                  <p>{item.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            {Array.from({ length: gridCells.length - items.length }).map(
              (_, index) => (
                <div
                  key={`empty-${index}`}
                  className="aspect-square bg-muted/20 rounded-md"
                />
              ),
            )}
          </div>
        </TooltipProvider>
      )}
    </div>
  );
}
