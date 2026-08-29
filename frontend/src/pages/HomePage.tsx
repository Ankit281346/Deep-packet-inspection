import React from 'react';
import { Play, ShieldAlert, Cpu } from 'lucide-react';
import { PcapDropzone } from '../components/upload/PcapDropzone';
import { BlockingRulesForm } from '../components/rules/BlockingRulesForm';
import { ResultsSummary } from '../components/results/ResultsSummary';
import { EmptyState } from '../components/states/EmptyState';
import { LoadingState } from '../components/states/LoadingState';
import { ErrorState } from '../components/states/ErrorState';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { useAnalysis } from '../hooks/useAnalysis';

export const HomePage: React.FC = () => {
  const {
    backendOnline,
    knownApps,
    file,
    setFile,
    blockedApps,
    blockedIps,
    blockedDomains,
    toggleBlockedApp,
    addBlockedIp,
    removeBlockedIp,
    addBlockedDomain,
    removeBlockedDomain,
    clearAllRules,
    isLoading,
    uploadProgress,
    error,
    results,
    runAnalysis,
    resetAnalysis,
  } = useAnalysis();

  // Load sample dataset (test_dpi.pcap) if user triggers it
  const handleUseSample = async () => {
    try {
      const response = await fetch('/test_dpi.pcap');
      if (response.ok) {
        const blob = await response.blob();
        const sampleFile = new File([blob], 'test_dpi.pcap', { type: 'application/vnd.tcpdump.pcap' });
        setFile(sampleFile);
      }
    } catch {
      // Fallback
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner / Hero Intro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-border/60">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-mono text-text-primary tracking-tight">
              Network Packet Inspection & Flow Control
            </h1>
          </div>
          <p className="text-sm text-text-secondary mt-1 max-w-2xl">
            Upload raw network captures to perform Layer-7 application recognition via TLS Server Name Indication (SNI) and enforce granular flow filtering policies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-surface border border-border text-xs font-mono text-text-secondary">
            <Cpu className="w-3.5 h-3.5 text-primary" />
            <span>FastPath & Load Balancers</span>
          </div>
        </div>
      </div>

      {/* Backend Offline Warning Banner */}
      {backendOnline === false && (
        <div className="p-4 rounded-xl bg-accent/10 border border-accent/30 text-accent flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-xs font-mono">
            <p className="font-bold text-sm">Bridge Server Disconnected</p>
            <p className="text-text-secondary mt-1">
              Could not reach the FastAPI bridge at <code className="text-accent font-bold">http://localhost:8090/api</code>.
              Start the backend with: <code className="bg-bg-surface px-1.5 py-0.5 rounded border border-border text-text-primary">cd backend && uvicorn main:app --port 8090 --reload</code>
            </p>
          </div>
        </div>
      )}

      {/* Main 2-Column Workstation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Configuration & Upload (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Step 1: Upload Card */}
          <Card>
            <CardHeader>
              <CardTitle>
                <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-mono">
                  1
                </span>
                <span>Upload Packet Capture (PCAP)</span>
              </CardTitle>
            </CardHeader>

            <PcapDropzone
              file={file}
              onFileSelect={setFile}
              disabled={isLoading}
            />
          </Card>

          {/* Step 2: Inspection Rules Card */}
          <Card>
            <CardHeader>
              <CardTitle>
                <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-mono">
                  2
                </span>
                <span>Configure DPI Rules</span>
              </CardTitle>
            </CardHeader>

            <BlockingRulesForm
              knownApps={knownApps}
              blockedApps={blockedApps}
              blockedIps={blockedIps}
              blockedDomains={blockedDomains}
              onToggleApp={toggleBlockedApp}
              onAddIp={addBlockedIp}
              onRemoveIp={removeBlockedIp}
              onAddDomain={addBlockedDomain}
              onRemoveDomain={removeBlockedDomain}
              onClearRules={clearAllRules}
              disabled={isLoading}
            />
          </Card>

          {/* Action Trigger Button */}
          <Button
            variant="primary"
            size="lg"
            className="w-full shadow-glow"
            onClick={runAnalysis}
            isLoading={isLoading}
            disabled={!file || isLoading || backendOnline === false}
            leftIcon={<Play className="w-4 h-4 fill-current" />}
          >
            {isLoading ? 'Executing DPI Engine...' : 'Run Deep Packet Inspection'}
          </Button>
        </div>

        {/* Right Column: Telemetry & Results (7 cols) */}
        <div className="lg:col-span-7">
          {isLoading ? (
            <LoadingState progress={uploadProgress} />
          ) : error ? (
            <ErrorState message={error} onRetry={runAnalysis} />
          ) : results ? (
            <ResultsSummary data={results} onReset={resetAnalysis} />
          ) : (
            <EmptyState onUseSample={handleUseSample} />
          )}
        </div>
      </div>
    </div>
  );
};
