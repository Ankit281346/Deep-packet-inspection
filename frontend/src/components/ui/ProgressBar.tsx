import React from 'react';
import { clsx } from 'clsx';

export interface ProgressBarProps {
  value: number; // 0 - 100
  max?: number;
  variant?: 'primary' | 'accent' | 'success' | 'warning';
  showLabel?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  variant = 'primary',
  showLabel = false,
  className,
  size = 'md',
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const fillColors = {
    primary: 'bg-primary',
    accent: 'bg-accent',
    success: 'bg-success',
    warning: 'bg-warning',
  };

  return (
    <div className={clsx('w-full flex items-center gap-3', className)}>
      <div className={clsx('w-full bg-bg-surface2 rounded-full overflow-hidden border border-border/40', heightClasses[size])}>
        <div
          className={clsx('h-full transition-all duration-500 ease-out rounded-full', fillColors[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono text-text-secondary min-w-[45px] text-right">
          {percentage.toFixed(1)}%
        </span>
      )}
    </div>
  );
};
