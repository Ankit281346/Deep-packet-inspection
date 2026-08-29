import React, { useState, useMemo } from 'react';
import { Globe, Search, ShieldBan, ShieldCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { DetectedDomain, BlockedRules } from '../../types/dpi';

export interface DomainTableProps {
  domains: DetectedDomain[];
  blockedRules: BlockedRules;
}

export const DomainTable: React.FC<DomainTableProps> = ({ domains, blockedRules }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'BLOCKED' | 'FORWARDED'>('ALL');

  // Check if a specific domain or its app is blocked
  const isDomainBlocked = (domain: string, app: string) => {
    if (blockedRules.apps.includes(app)) return true;
    for (const d of blockedRules.domains) {
      if (domain.toLowerCase().includes(d.toLowerCase())) return true;
    }
    return false;
  };

  const filteredDomains = useMemo(() => {
    return domains.filter((item) => {
      const matchesSearch =
        item.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.app.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      const blocked = isDomainBlocked(item.domain, item.app);
      if (filterType === 'BLOCKED') return blocked;
      if (filterType === 'FORWARDED') return !blocked;
      return true;
    });
  }, [domains, searchTerm, filterType, blockedRules]);

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-col sm:flex-row items-start sm:items-center gap-3">
        <div>
          <CardTitle>
            <Globe className="w-4 h-4 text-primary" />
            <span>Detected Domains & Server Name Indications (SNI)</span>
          </CardTitle>
          <p className="text-xs text-text-muted mt-0.5 font-mono">
            Extracted from unencrypted TLS 1.2/1.3 Client Hello & HTTP Host headers
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search domain..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-8 py-1 text-xs font-mono w-full"
            />
          </div>

          <div className="flex rounded-lg border border-border bg-bg-surface2 p-0.5 text-xs font-mono">
            <button
              onClick={() => setFilterType('ALL')}
              className={`px-2 py-0.5 rounded ${
                filterType === 'ALL' ? 'bg-primary text-white font-semibold' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              All ({domains.length})
            </button>
            <button
              onClick={() => setFilterType('BLOCKED')}
              className={`px-2 py-0.5 rounded ${
                filterType === 'BLOCKED' ? 'bg-accent text-white font-semibold' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              Blocked
            </button>
          </div>
        </div>
      </CardHeader>

      {/* Table */}
      {filteredDomains.length === 0 ? (
        <div className="py-12 text-center text-xs font-mono text-text-muted">
          No domains matched the query.
        </div>
      ) : (
        <div className="overflow-x-auto max-h-[360px] scrollbar-thin">
          <table className="w-full text-left text-xs font-mono">
            <thead className="sticky top-0 bg-bg-surface border-b border-border text-text-muted uppercase text-[10px] tracking-wider z-10">
              <tr>
                <th className="py-2.5 px-3">Extracted Domain / Hostname</th>
                <th className="py-2.5 px-3">Classified App</th>
                <th className="py-2.5 px-3 text-right">DPI Policy Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredDomains.map((item, idx) => {
                const blocked = isDomainBlocked(item.domain, item.app);
                return (
                  <tr
                    key={`${item.domain}-${idx}`}
                    className="hover:bg-bg-surface2/60 transition-colors group"
                  >
                    <td className="py-2.5 px-3 font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {item.domain}
                    </td>
                    <td className="py-2.5 px-3 text-text-secondary">
                      <span className="px-2 py-0.5 rounded bg-bg-surface2 border border-border/60">
                        {item.app}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {blocked ? (
                        <Badge variant="danger" size="sm" dot>
                          <ShieldBan className="w-3 h-3" />
                          DROPPED
                        </Badge>
                      ) : (
                        <Badge variant="success" size="sm">
                          <ShieldCheck className="w-3 h-3" />
                          FORWARDED
                        </Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};
