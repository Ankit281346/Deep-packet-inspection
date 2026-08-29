import React from 'react';
import { Network, ArrowUpRight } from 'lucide-react';
import { Card } from '../ui/Card';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  onUseSample?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No PCAP Analysis Active',
  description = 'Upload a network capture (.pcap, .pcapng) file on the left and configure blocking rules to inspect application traffic and flows.',
  onUseSample,
}) => {
  return (
    <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed border-border/80 min-h-[420px]">
      <div className="w-16 h-16 rounded-2xl bg-bg-surface2 border border-border flex items-center justify-center text-text-muted mb-4 shadow-card">
        <Network className="w-8 h-8 text-primary/70 animate-pulse-slow" />
      </div>
      <h3 className="font-mono text-lg font-semibold text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-secondary max-w-md mb-6 leading-relaxed">
        {description}
      </p>

      {onUseSample && (
        <button
          onClick={onUseSample}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:text-primary-hover hover:underline cursor-pointer transition-colors"
        >
          <span>Use included test_dpi.pcap sample dataset</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </Card>
  );
};
