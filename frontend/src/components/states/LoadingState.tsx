import React from 'react';
import { Card } from '../ui/Card';
import { Spinner } from '../ui/Spinner';
import { ProgressBar } from '../ui/ProgressBar';

export interface LoadingStateProps {
  progress?: number;
  stage?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  progress = 45,
  stage = 'Executing C++ Deep Packet Inspection engine...',
}) => {
  return (
    <Card className="flex flex-col items-center justify-center p-12 text-center min-h-[420px]">
      <div className="relative mb-6">
        <Spinner size="xl" />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-primary">
          DPI
        </div>
      </div>

      <h3 className="font-mono text-lg font-semibold text-text-primary mb-2">
        Analyzing Network Traffic
      </h3>
      <p className="text-sm text-text-secondary max-w-sm mb-6">
        {stage}
      </p>

      <div className="w-full max-w-md space-y-2">
        <ProgressBar value={progress} variant="primary" showLabel />
        <div className="flex justify-between text-[11px] font-mono text-text-muted">
          <span>Parsing 5-tuples & SNI</span>
          <span>Filtering flows</span>
        </div>
      </div>
    </Card>
  );
};
