import { useState, useEffect, useCallback } from 'react';
import type { AnalysisResponse, HealthResponse } from '../types/dpi';
import { dpiApi } from '../api/dpiApi';

export const useAnalysis = () => {
  // System status
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [binaryFound, setBinaryFound] = useState<boolean | null>(null);
  const [knownApps, setKnownApps] = useState<string[]>([]);

  // Form input state
  const [file, setFile] = useState<File | null>(null);
  const [blockedApps, setBlockedApps] = useState<string[]>([]);
  const [blockedIps, setBlockedIps] = useState<string[]>([]);
  const [blockedDomains, setBlockedDomains] = useState<string[]>([]);

  // Execution state
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResponse | null>(null);

  // Check health and load known apps on mount
  const checkHealth = useCallback(async () => {
    try {
      const health: HealthResponse = await dpiApi.checkHealth();
      setBackendOnline(true);
      setBinaryFound(health.binary_found);

      const apps = await dpiApi.getKnownApps();
      setKnownApps(apps);
    } catch {
      setBackendOnline(false);
      setBinaryFound(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 15000);
    return () => clearInterval(interval);
  }, [checkHealth]);

  // Rule management helpers
  const toggleBlockedApp = (app: string) => {
    setBlockedApps((prev) =>
      prev.includes(app) ? prev.filter((a) => a !== app) : [...prev, app]
    );
  };

  const addBlockedIp = (ip: string) => {
    if (!blockedIps.includes(ip)) {
      setBlockedIps((prev) => [...prev, ip]);
    }
  };

  const removeBlockedIp = (ip: string) => {
    setBlockedIps((prev) => prev.filter((i) => i !== ip));
  };

  const addBlockedDomain = (domain: string) => {
    if (!blockedDomains.includes(domain)) {
      setBlockedDomains((prev) => [...prev, domain]);
    }
  };

  const removeBlockedDomain = (domain: string) => {
    setBlockedDomains((prev) => prev.filter((d) => d !== domain));
  };

  const clearAllRules = () => {
    setBlockedApps([]);
    setBlockedIps([]);
    setBlockedDomains([]);
  };

  // Submit analysis
  const runAnalysis = async () => {
    if (!file) {
      setError('Please select a PCAP capture file to inspect.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setUploadProgress(10);

    try {
      const response = await dpiApi.analyzePcap(
        file,
        blockedApps,
        blockedIps,
        blockedDomains,
        (progressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(Math.min(90, percent));
          }
        }
      );

      setUploadProgress(100);
      setResults(response);
    } catch (err: unknown) {
      const errObj = err as { response?: { data?: { detail?: string } }; message?: string };
      const errorMessage =
        errObj.response?.data?.detail ||
        errObj.message ||
        'Failed to process PCAP file. Ensure the DPI Engine backend bridge is running.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const resetAnalysis = () => {
    setResults(null);
    setError(null);
    setFile(null);
  };

  return {
    backendOnline,
    binaryFound,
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
    checkHealth,
  };
};
