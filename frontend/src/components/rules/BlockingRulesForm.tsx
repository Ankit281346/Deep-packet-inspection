import React, { useState } from 'react';
import { ShieldAlert, Plus, X, Globe, Server, Layers } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface BlockingRulesFormProps {
  knownApps: string[];
  blockedApps: string[];
  blockedIps: string[];
  blockedDomains: string[];
  onToggleApp: (app: string) => void;
  onAddIp: (ip: string) => void;
  onRemoveIp: (ip: string) => void;
  onAddDomain: (domain: string) => void;
  onRemoveDomain: (domain: string) => void;
  onClearRules: () => void;
  disabled?: boolean;
}

export const BlockingRulesForm: React.FC<BlockingRulesFormProps> = ({
  knownApps,
  blockedApps,
  blockedIps,
  blockedDomains,
  onToggleApp,
  onAddIp,
  onRemoveIp,
  onAddDomain,
  onRemoveDomain,
  onClearRules,
  disabled = false,
}) => {
  const [ipInput, setIpInput] = useState('');
  const [domainInput, setDomainInput] = useState('');

  const handleAddIp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipInput.trim()) return;
    onAddIp(ipInput.trim());
    setIpInput('');
  };

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainInput.trim()) return;
    onAddDomain(domainInput.trim());
    setDomainInput('');
  };

  const totalRulesCount = blockedApps.length + blockedIps.length + blockedDomains.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-accent" />
          <h4 className="font-mono text-sm font-semibold text-text-primary">
            Inspection & Blocking Rules
          </h4>
          {totalRulesCount > 0 && (
            <Badge variant="danger" size="sm">
              {totalRulesCount} active
            </Badge>
          )}
        </div>

        {totalRulesCount > 0 && (
          <button
            type="button"
            onClick={onClearRules}
            disabled={disabled}
            className="text-xs text-text-muted hover:text-accent cursor-pointer transition-colors font-mono"
          >
            Clear all rules
          </button>
        )}
      </div>

      {/* 1. Block Applications (SNI match) */}
      <div>
        <label className="block text-xs font-mono font-medium text-text-secondary mb-2.5 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-primary" />
          <span>Block Applications by Layer-7 Signature</span>
        </label>
        <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
          {knownApps
            .filter((app) => app !== 'Unknown')
            .map((app) => {
              const isBlocked = blockedApps.includes(app);
              return (
                <button
                  key={app}
                  type="button"
                  onClick={() => !disabled && onToggleApp(app)}
                  disabled={disabled}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all duration-150 cursor-pointer border ${
                    isBlocked
                      ? 'bg-accent/20 text-accent border-accent/40 shadow-sm'
                      : 'bg-bg-surface2 text-text-secondary border-border/70 hover:border-border hover:text-text-primary'
                  }`}
                >
                  {isBlocked ? '✕ ' : '+ '}
                  {app}
                </button>
              );
            })}
        </div>
      </div>

      {/* 2. Block IP Addresses */}
      <div>
        <label className="block text-xs font-mono font-medium text-text-secondary mb-2 flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5 text-primary" />
          <span>Block Source IP Addresses</span>
        </label>
        <form onSubmit={handleAddIp} className="flex gap-2 mb-2.5">
          <input
            type="text"
            placeholder="e.g. 192.168.1.50"
            value={ipInput}
            onChange={(e) => setIpInput(e.target.value)}
            disabled={disabled}
            className="input font-mono text-xs py-1.5"
          />
          <Button
            type="submit"
            size="sm"
            variant="outline"
            disabled={disabled || !ipInput.trim()}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add
          </Button>
        </form>

        {blockedIps.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {blockedIps.map((ip) => (
              <span
                key={ip}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/15 border border-accent/30 text-accent font-mono text-xs"
              >
                <span>{ip}</span>
                <button
                  type="button"
                  onClick={() => onRemoveIp(ip)}
                  disabled={disabled}
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 3. Block Domain Substrings */}
      <div>
        <label className="block text-xs font-mono font-medium text-text-secondary mb-2 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-primary" />
          <span>Block Domain / SNI Substrings</span>
        </label>
        <form onSubmit={handleAddDomain} className="flex gap-2 mb-2.5">
          <input
            type="text"
            placeholder="e.g. tiktok, fbcdn, doubleclick"
            value={domainInput}
            onChange={(e) => setDomainInput(e.target.value)}
            disabled={disabled}
            className="input font-mono text-xs py-1.5"
          />
          <Button
            type="submit"
            size="sm"
            variant="outline"
            disabled={disabled || !domainInput.trim()}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add
          </Button>
        </form>

        {blockedDomains.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {blockedDomains.map((dom) => (
              <span
                key={dom}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/15 border border-accent/30 text-accent font-mono text-xs"
              >
                <span>{dom}</span>
                <button
                  type="button"
                  onClick={() => onRemoveDomain(dom)}
                  disabled={disabled}
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
