import axios from 'axios';
import type { AnalysisResponse, HealthResponse, AppsResponse } from '../types/dpi';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8090/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000, // 2 minutes timeout for large PCAP parsing
});

export const dpiApi = {
  /**
   * Check backend health and C++ binary status
   */
  async checkHealth(): Promise<HealthResponse> {
    const res = await apiClient.get<HealthResponse>('/health');
    return res.data;
  },

  /**
   * Fetch known application list supported by DPI signatures
   */
  async getKnownApps(): Promise<string[]> {
    const res = await apiClient.get<AppsResponse>('/apps');
    return res.data.apps;
  },

  /**
   * Submit PCAP file and blocking rules for deep inspection
   */
  async analyzePcap(
    file: File,
    blockedApps: string[],
    blockedIps: string[],
    blockedDomains: string[],
    onUploadProgress?: (progressEvent: { loaded: number; total?: number }) => void
  ): Promise<AnalysisResponse> {
    const formData = new FormData();
    formData.append('file', file);
    if (blockedApps.length > 0) {
      formData.append('block_apps', blockedApps.join(','));
    }
    if (blockedIps.length > 0) {
      formData.append('block_ips', blockedIps.join(','));
    }
    if (blockedDomains.length > 0) {
      formData.append('block_domains', blockedDomains.join(','));
    }

    const res = await apiClient.post<AnalysisResponse>('/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });

    return res.data;
  },

  /**
   * Build the download URL for filtered output PCAP
   */
  getDownloadUrl(jobId: string): string {
    return `${API_BASE_URL}/download/${jobId}`;
  },
};
