import { Button } from '@/components/ui/button';
import { ChevronRight, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type ActionPanelProps = {
  actions: string[];
  onAction: (actionText: string) => void;
  isLoading: boolean;
};

const ActionIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 mr-2 flex-shrink-0"
  >
    <path
      d="M5.02995 1.45999C5.21543 1.27451 5.53199 1.27451 5.71747 1.45999L10.2175 5.95999C10.7411 6.48358 10.7411 7.33663 10.2175 7.86022L5.71747 12.3602C5.53199 12.5457 5.21543 12.5457 5.02995 12.3602C4.84447 12.1747 4.84447 11.8582 5.02995 11.6727L9.52995 7.17271C9.65453 7.04813 9.65453 6.85191 9.52995 6.72733L5.02995 2.22733C4.84447 2.04185 4.84447 1.64547 5.02995 1.45999Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    ></path>
  </svg>
);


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
                className="justify-start text-left h-auto min-h-16 p-4 transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary-foreground"
                onClick={() => onAction(action)}
                disabled={isLoading}
              >
                <ActionIcon />
                <span className="flex-grow">{action}</span>
              </Button>
            ))}
      </div>
    </div>
  );
}
