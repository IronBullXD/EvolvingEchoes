import { Button } from '@/components/ui/button';
import { ChevronRight, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type ActionPanelProps = {
  actions: string[];
  onAction: (actionText: string) => void;
  isLoading: boolean;
};

export default function ActionPanel({
  actions,
  onAction,
  isLoading,
}: ActionPanelProps) {
  return (
    <div className="flex-shrink-0 pt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.length === 0 || (isLoading && actions.length > 0)
          ? Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-16 w-full" />
            ))
          : actions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="justify-start text-left h-auto min-h-16 p-4 transition-colors hover:border-primary/50 hover:bg-primary/10"
                onClick={() => onAction(action)}
                disabled={isLoading}
              >
                <ChevronRight className="h-4 w-4 mr-2 flex-shrink-0" />
                <span className="flex-grow">{action}</span>
              </Button>
            ))}
      </div>
    </div>
  );
}
