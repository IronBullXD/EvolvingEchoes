import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Archive } from 'lucide-react';

type InventoryProps = {
  items: GameItem[];
};

export default function Inventory({ items }: InventoryProps) {
  return (
    <div data-sidebar="group" className="p-2">
      <div data-sidebar="group-label" className="flex items-center gap-2">
        <Archive className="text-muted-foreground" />
        <span className="text-sm font-medium">Inventory</span>
      </div>
      <div data-sidebar="group-content" className="mt-2 text-sm">
        {items.length === 0 ? (
          <p className="text-muted-foreground">Your pockets are empty.</p>
        ) : (
          <div className="grid grid-cols-5 gap-2">
            <TooltipProvider>
              {items.map((item) => (
                <Tooltip key={item.id} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div className="relative flex items-center justify-center p-2 rounded-md hover:bg-sidebar-accent cursor-default aspect-square">
                      <code className="font-code text-accent text-2xl">
                        {item.ascii}
                      </code>
                      <span className="absolute bottom-0 right-0 text-xs text-muted-foreground">
                        {item.quantity}
                      </span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p className="font-bold">{item.name}</p>
                    <p>{item.description}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </div>
        )}
      </div>
    </div>
  );
}
