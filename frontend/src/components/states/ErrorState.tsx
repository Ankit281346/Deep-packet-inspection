import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Analysis Execution Failed',
  message,
  onRetry,
}) => {
  return (
    <Card className="flex flex-col items-center justify-center p-12 text-center border-accent/30 bg-accent/5 min-h-[420px]">
      <div className="w-14 h-14 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent mb-4">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h3 className="font-mono text-lg font-semibold text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-secondary max-w-md mb-6 leading-relaxed bg-bg-surface p-3 rounded-lg border border-border/80 font-mono text-xs text-left overflow-x-auto text-accent">
        {message}
      </p>

      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} leftIcon={<RefreshCw className="w-3.5 h-3.5" />}>
          Try Again
        </Button>
      )}
    </Card>
  );
};
