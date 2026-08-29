import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  elevated = false,
  hoverable = false,
  ...props
}) => {
  return (
    <div
      className={clsx(
        elevated ? 'bg-bg-surface2' : 'bg-bg-surface',
        'rounded-xl border border-border/80 shadow-card p-5 transition-all duration-200',
        hoverable && 'hover:border-primary/40 hover:shadow-card-hover cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div className={clsx('flex items-center justify-between pb-4 mb-4 border-b border-border/60', className)} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className,
  ...props
}) => {
  return (
    <h3 className={clsx('text-base font-semibold text-text-primary flex items-center gap-2', className)} {...props}>
      {children}
    </h3>
  );
};
