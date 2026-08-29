import React from 'react';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { useAnalysis } from './hooks/useAnalysis';

export const App: React.FC = () => {
  const { backendOnline, binaryFound, results } = useAnalysis();

  return (
    <AppShell
      backendOnline={backendOnline}
      binaryFound={binaryFound}
      activeJobId={results?.job_id}
    >
      <HomePage />
    </AppShell>
  );
};

export default App;
