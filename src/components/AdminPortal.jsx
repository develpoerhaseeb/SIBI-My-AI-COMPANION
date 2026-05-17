import { useState } from 'react';
import '../styles/admin.css';

export default function AdminPortal({ config, onSave, onClose }) {
  const [password, setPassword] = useState(config.password || 'sibi');
  const [groq, setGroq] = useState(config.apiKeys?.groq || '');
  const [openai, setOpenai] = useState(config.apiKeys?.openai || '');
  const [weather, setWeather] = useState(config.apiKeys?.weather || '');
  const [custom, setCustom] = useState(config.apiKeys?.custom || '');
  const [typingSpeed, setTypingSpeed] = useState(config.settings?.typingSpeed ?? 30);
  const [particles, setParticles] = useState(config.settings?.particlesEnabled ?? true);
  const [scanLines, setScanLines] = useState(config.settings?.scanLinesEnabled ?? true);
  const [sound, setSound] = useState(config.settings?.soundEnabled ?? true);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await onSave({
      ...config,
      password,
      apiKeys: { groq, openai, weather, custom },
      settings: {
        typingSpeed: Number(typingSpeed),
        particlesEnabled: particles,
        scanLinesEnabled: scanLines,
        soundEnabled: sound,
      },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="admin-overlay">
      <div className="admin-portal panel-border">
        <header className="admin-header">
          <h2 className="glow-text">ADMIN PORTAL</h2>
          <button type="button" className="admin-close" onClick={onClose}>X</button>
        </header>

        <section className="admin-section">
          <h3>SECURITY</h3>
          <label>
            Access Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </section>

        <section className="admin-section">
          <h3>API KEYS</h3>
          <label>Groq API Key<input type="password" value={groq} onChange={(e) => setGroq(e.target.value)} placeholder="gsk_..." /></label>
          <label>OpenAI API Key<input value={openai} onChange={(e) => setOpenai(e.target.value)} placeholder="sk-..." /></label>
          <label>Weather API Key<input value={weather} onChange={(e) => setWeather(e.target.value)} /></label>
          <label>Custom API Key<input value={custom} onChange={(e) => setCustom(e.target.value)} /></label>
        </section>

        <section className="admin-section">
          <h3>SETTINGS</h3>
          <label>Typing Speed (ms)<input type="number" min="10" max="100" value={typingSpeed} onChange={(e) => setTypingSpeed(e.target.value)} /></label>
          <label className="admin-check"><input type="checkbox" checked={particles} onChange={(e) => setParticles(e.target.checked)} /> Particles</label>
          <label className="admin-check"><input type="checkbox" checked={scanLines} onChange={(e) => setScanLines(e.target.checked)} /> Scan Lines</label>
          <label className="admin-check"><input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> Sound</label>
        </section>

        <footer className="admin-footer">
          <button type="button" className="admin-save" onClick={handleSave}>SAVE CONFIG</button>
          {saved && <span className="admin-saved">SAVED</span>}
        </footer>
        <p className="admin-hint">Shortcut: Ctrl+Shift+S</p>
      </div>
    </div>
  );
}