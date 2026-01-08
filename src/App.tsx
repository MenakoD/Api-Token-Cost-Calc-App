import { useState } from 'react';
import { Layout } from './components/Layout';
import { ThemeProvider } from './components/ThemeProvider';
import { ModeSelector } from './components/ModeSelector';
import { ManualMode } from './components/ManualMode';
import { ScanMode } from './components/ScanMode';

function App() {
  const [mode, setMode] = useState<'manual' | 'scan'>('manual');

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <Layout>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              API & Token Cost Calculator
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Estimate the cost of your AI integration in seconds. Compare providers, visualize usage, and optimize your spend.
            </p>
          </div>

          <ModeSelector mode={mode} setMode={setMode} />

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {mode === 'manual' ? <ManualMode /> : <ScanMode />}
          </div>
        </div>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
