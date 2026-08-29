import React from 'react';
import { Header } from './Header';

export interface AppShellProps {
  children: React.ReactNode;
  backendOnline: boolean | null;
  binaryFound: boolean | null;
  activeJobId?: string | null;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  backendOnline,
  binaryFound,
  activeJobId,
}) => {
  return (
    <div className="min-h-screen bg-bg-base flex flex-col selection:bg-primary/30 selection:text-text-primary">
      {/* Header */}
      <Header
        backendOnline={backendOnline}
        binaryFound={binaryFound}
        activeJobId={activeJobId}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border/60 bg-bg-base/60 py-6 text-center text-xs text-text-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono">
            <span>DPI Engine</span>
            <span>•</span>
            <span>TLS Client Hello SNI Extractor</span>
            <span>•</span>
            <span>5-Tuple Flow Balancer</span>
          </div>
          <div className="text-text-secondary">
            Production-Grade C++ Network Inspection Interface
          </div>
        </div>
      </footer>
    </div>
  );
};
