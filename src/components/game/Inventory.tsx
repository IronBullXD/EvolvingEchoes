import type { GameItem } from '@/lib/game-types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type InventoryProps = {
  items: GameItem[];
};

export default function Inventory({ items }: InventoryProps) {
  return (
    <div className="mt-4 text-sm flex flex-col gap-2">
      {items.length === 0 ? (
        <p className="text-muted-foreground">Your pockets are empty.</p>
      ) : (
        <TooltipProvider>
          {items.map((item) => (
            <Tooltip key={item.id} delayDuration={0}>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-default">
                  <div className="flex items-center gap-2">
                    <code className="font-code text-accent-foreground text-lg">
                      {item.ascii}
                    </code>
                    <span>{item.name}</span>
                  </div>
                  <span className="text-muted-foreground">x{item.quantity}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-bold">{item.name}</p>
                <p>{item.description}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      )}
    </div>
  );
}
