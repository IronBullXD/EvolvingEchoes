import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

type ActionPanelProps = {
  actions: { text: string; action: () => void }[];
};

export default function ActionPanel({ actions }: ActionPanelProps) {
  return (
    <div className="flex-shrink-0 border-t border-border/50 pt-6">
      <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
        Actions
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant="outline"
            className="justify-start text-left h-auto p-4 transition-colors hover:border-accent hover:bg-accent/10"
            onClick={action.action}
          >
            <ChevronRight className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className="flex-grow">{action.text}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
