export interface DPIStats {
  total_packets: number;
  forwarded: number;
  dropped: number;
  active_flows: number;
  tcp_packets: number;
  udp_packets: number;
}

export interface AppBreakdownItem {
  app: string;
  count: number;
  percentage: number;
  blocked: boolean;
}

export interface DetectedDomain {
  domain: string;
  app: string;
}

export interface BlockedRules {
  ips: string[];
  apps: string[];
  domains: string[];
}

export interface AnalysisResponse {
  job_id: string;
  stats: DPIStats;
  app_breakdown: AppBreakdownItem[];
  detected_domains: DetectedDomain[];
  blocked_rules: BlockedRules;
  output_pcap_available: boolean;
  raw_output?: string;
}

export interface HealthResponse {
  status: string;
  binary: string;
  binary_found: boolean;
}

export interface AppsResponse {
  apps: string[];
}

export interface AnalysisFilter {
  searchDomain: string;
  selectedApp: string;
  statusFilter: 'ALL' | 'BLOCKED' | 'FORWARDED';
}
