import { useState, useEffect, useCallback } from 'react';
import TargetingBorder from './components/TargetingBorder';
import StartupScreen from './components/StartupScreen';
import MainLayout from './components/MainLayout';
import AdminPortal from './components/AdminPortal';
import CalculatorPopup from './components/CalculatorPopup';
import { useStorage } from './hooks/useStorage';

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [configVersion, setConfigVersion] = useState(0);
  const { data: config, save: saveConfig } = useStorage('config.json', {
    password: 'sibi',
    apiKeys: { groq: '', openai: '', weather: '', custom: '' },
    settings: { soundEnabled: true, particlesEnabled: true, scanLinesEnabled: true, typingSpeed: 30 },
  });

  const handleKeyDown = useCallback((e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'S') {
      e.preventDefault();
      setShowAdmin((v) => !v);
    }
    if (e.ctrlKey && e.key === 'c' && !e.shiftKey && !e.altKey) {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag !== 'input' && tag !== 'textarea') {
        e.preventDefault();
        setShowCalculator((v) => !v);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!authenticated) {
    return (
      <>
        <TargetingBorder />
        <StartupScreen
          onAuthenticate={() => setAuthenticated(true)}
          password={config.password || 'sibi'}
        />
      </>
    );
  }

  return (
    <>
      <TargetingBorder />
      <MainLayout key={configVersion} config={config} />
      {showAdmin && (
        <AdminPortal
          config={config}
          onSave={async (cfg) => {
            await saveConfig(cfg);
            setConfigVersion((v) => v + 1);
          }}
          onClose={() => setShowAdmin(false)}
        />
      )}
      {showCalculator && <CalculatorPopup onClose={() => setShowCalculator(false)} />}
    </>
  );
}
