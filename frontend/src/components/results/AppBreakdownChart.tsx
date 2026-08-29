import React from 'react';
import { PieChart } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { AppBreakdownItem } from '../../types/dpi';

export interface AppBreakdownChartProps {
  items: AppBreakdownItem[];
  totalPackets: number;
}

export const AppBreakdownChart: React.FC<AppBreakdownChartProps> = ({
  items,
}) => {
  if (!items || items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <PieChart className="w-4 h-4 text-primary" />
            <span>Layer-7 Application Distribution</span>
          </CardTitle>
        </CardHeader>
        <div className="py-8 text-center text-xs font-mono text-text-muted">
          No application signatures detected in capture.
        </div>
      </Card>
    );
  }

  // Color mapping for prominent applications
  const getAppBarColor = (app: string, blocked: boolean) => {
    if (blocked) return 'bg-accent';
    const appLower = app.toLowerCase();
    if (appLower.includes('youtube') || appLower.includes('netflix')) return 'bg-red-500';
    if (appLower.includes('facebook') || appLower.includes('twitter')) return 'bg-blue-400';
    if (appLower.includes('google') || appLower.includes('https')) return 'bg-primary';
    if (appLower.includes('spotify') || appLower.includes('whatsapp')) return 'bg-success';
    if (appLower.includes('dns') || appLower.includes('cloudflare')) return 'bg-warning';
    return 'bg-indigo-400';
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>
          <PieChart className="w-4 h-4 text-primary" />
          <span>Layer-7 Application Distribution</span>
        </CardTitle>
        <span className="text-xs font-mono text-text-muted">
          {items.length} detected application classes
        </span>
      </CardHeader>

      <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[380px] pr-1 scrollbar-thin">
        {items.map((item) => {
          const barColor = getAppBarColor(item.app, item.blocked);
          return (
            <div key={item.app} className="group">
              <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                    {item.app}
                  </span>
                  {item.blocked && (
                    <Badge variant="danger" size="sm" dot>
                      Blocked
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-3 text-text-secondary">
                  <span>{item.count.toLocaleString()} pkts</span>
                  <span className="font-semibold text-text-primary min-w-[45px] text-right">
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-bg-surface2 rounded-full overflow-hidden border border-border/40">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${barColor} ${
                    item.blocked ? 'opacity-90' : 'opacity-80'
                  }`}
                  style={{ width: `${Math.max(item.percentage, 1.5)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
