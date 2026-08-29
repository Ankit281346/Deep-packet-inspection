import React from 'react';
import { clsx } from 'clsx';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'neutral',
  size = 'md',
  dot = false,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 rounded-full font-medium font-mono select-none';

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[11px]',
    md: 'px-2.5 py-1 text-xs',
  };

  const variantStyles = {
    primary: 'bg-primary/10 text-primary border border-primary/20',
    success: 'bg-success/10 text-success border border-success/20',
    danger: 'bg-accent/10 text-accent border border-accent/20',
    warning: 'bg-warning/10 text-warning border border-warning/20',
    neutral: 'bg-bg-surface2 text-text-secondary border border-border',
  };

  const dotColor = {
    primary: 'bg-primary',
    success: 'bg-success',
    danger: 'bg-accent',
    warning: 'bg-warning',
    neutral: 'bg-text-muted',
  };

  return (
    <span className={clsx(baseStyles, sizeStyles[size], variantStyles[variant], className)} {...props}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full animate-pulse', dotColor[variant])} />}
      {children}
    </span>
  );
};
