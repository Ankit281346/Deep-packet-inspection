import React from 'react';
import { ShieldCheck, Activity, Cpu, Radio, Sparkles } from 'lucide-react';
import { Badge } from '../ui/Badge';

export interface HeaderProps {
  backendOnline: boolean | null;
  binaryFound: boolean | null;
  activeJobId?: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  backendOnline,
  binaryFound,
  activeJobId,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-bg-base/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shadow-glow">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-lg text-text-primary tracking-tight">
                DPI<span className="text-primary">.ENGINE</span>
              </span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30 font-semibold">
                v2.0 Native
              </span>
            </div>
            <p className="text-xs text-text-muted hidden sm:block">
              Deep Packet Inspection & Flow Classifier
            </p>
          </div>
        </div>

        {/* System & Backend Status Indicators */}
        <div className="flex items-center gap-3">
          {/* C++ Core Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md bg-bg-surface border border-border text-xs text-text-secondary font-mono">
            <Cpu className="w-3.5 h-3.5 text-primary" />
            <span>C++17 Multi-Threaded Core</span>
          </div>

          {/* Active Job indicator */}
          {activeJobId && (
            <Badge variant="primary" size="sm" dot className="hidden sm:inline-flex">
              Job: {activeJobId.slice(0, 8)}...
            </Badge>
          )}

          {/* Engine Status */}
          {backendOnline === null ? (
            <Badge variant="neutral" size="sm">
              <Radio className="w-3 h-3 animate-spin" />
              Connecting...
            </Badge>
          ) : backendOnline && binaryFound ? (
            <Badge variant="success" size="sm" dot>
              <ShieldCheck className="w-3.5 h-3.5" />
              Engine Online
            </Badge>
          ) : (
            <Badge variant="danger" size="sm" dot>
              <Sparkles className="w-3.5 h-3.5" />
              Engine Offline
            </Badge>
          )}
        </div>
      </div>
    </header>
  );
};
