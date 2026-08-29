import React from 'react';
import { Layers, ShieldCheck, ShieldBan, GitMerge } from 'lucide-react';
import { Card } from '../ui/Card';
import type { DPIStats } from '../../types/dpi';

export interface StatsPanelProps {
  stats: DPIStats;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  const dropRate = stats.total_packets > 0 ? (stats.dropped / stats.total_packets) * 100 : 0;
  const forwardRate = stats.total_packets > 0 ? (stats.forwarded / stats.total_packets) * 100 : 0;

  const statCards = [
    {
      title: 'TOTAL PACKETS',
      value: stats.total_packets.toLocaleString(),
      subtitle: `${stats.tcp_packets || 0} TCP / ${stats.udp_packets || 0} UDP`,
      icon: Layers,
      color: 'text-primary',
      bg: 'bg-primary/10',
      border: 'border-primary/20',
    },
    {
      title: 'FORWARDED',
      value: stats.forwarded.toLocaleString(),
      subtitle: `${forwardRate.toFixed(1)}% allowed traffic`,
      icon: ShieldCheck,
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
    },
    {
      title: 'DROPPED / BLOCKED',
      value: stats.dropped.toLocaleString(),
      subtitle: `${dropRate.toFixed(1)}% enforcement rate`,
      icon: ShieldBan,
      color: 'text-accent',
      bg: 'bg-accent/10',
      border: 'border-accent/20',
    },
    {
      title: 'ACTIVE FLOWS',
      value: stats.active_flows.toLocaleString(),
      subtitle: 'Unique 5-tuple states',
      icon: GitMerge,
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.title}
            className={`flex flex-col justify-between relative overflow-hidden border ${card.border}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono tracking-wider font-semibold text-text-muted">
                {card.title}
              </span>
              <div className={`w-7 h-7 rounded-md ${card.bg} ${card.color} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-text-primary tracking-tight">
                {card.value}
              </div>
              <div className="text-xs text-text-secondary font-mono mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-border" />
                {card.subtitle}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
