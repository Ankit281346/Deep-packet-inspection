import React from 'react';
import { Download, RefreshCw, CheckCircle } from 'lucide-react';
import { StatsPanel } from './StatsPanel';
import { AppBreakdownChart } from './AppBreakdownChart';
import { DomainTable } from './DomainTable';
import { RawTerminalOutput } from './RawTerminalOutput';
import { Button } from '../ui/Button';
import type { AnalysisResponse } from '../../types/dpi';
import { dpiApi } from '../../api/dpiApi';

export interface ResultsSummaryProps {
  data: AnalysisResponse;
  onReset: () => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({ data, onReset }) => {
  const downloadUrl = dpiApi.getDownloadUrl(data.job_id);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner with Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-bg-surface border border-border/80 shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-success/10 border border-success/30 flex items-center justify-center text-success shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-mono text-sm font-semibold text-text-primary">
              Analysis Completed Successfully
            </h3>
            <p className="text-xs text-text-muted font-mono">
              Job ID: <span className="text-text-secondary">{data.job_id}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            New Capture
          </Button>

          {data.output_pcap_available && (
            <a href={downloadUrl} download="filtered_output.pcap" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                leftIcon={<Download className="w-3.5 h-3.5" />}
              >
                Download Filtered PCAP
              </Button>
            </a>
          )}
        </div>
      </div>

      {/* 4 Stat Cards */}
      <StatsPanel stats={data.stats} />

      {/* Charts & Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AppBreakdownChart
          items={data.app_breakdown}
          totalPackets={data.stats.total_packets}
        />
        <DomainTable
          domains={data.detected_domains}
          blockedRules={data.blocked_rules}
        />
      </div>

      {/* Raw Engine Console Output */}
      <RawTerminalOutput rawOutput={data.raw_output} />
    </div>
  );
};
