import { useState, useEffect } from 'react';
import '../styles/startup.css';

export default function StartupScreen({ onAuthenticate, password }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [initText, setInitText] = useState('');
  const fullInit = 'INITIALIZING SIBI...';

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      if (i <= fullInit.length) {
        setInitText(fullInit.slice(0, i));
        i += 1;
      } else {
        clearInterval(id);
      }
    }, 80);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === password) {
      onAuthenticate();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1500);
    }
  };

  return (
    <div className="startup">
      <div className="startup-scan" />
      <h1 className="startup-logo glow-text">SIBI</h1>
      <p className="startup-init">{initText}<span className="startup-cursor">_</span></p>
      <form className="startup-form" onSubmit={handleSubmit}>
        <input
          type="password"
          className={`startup-input ${error ? 'startup-input-error' : ''}`}
          placeholder="ENTER ACCESS CODE"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
        <button type="submit" className="startup-btn">AUTHENTICATE</button>
      </form>
      {error && <p className="startup-error">ACCESS DENIED</p>}
    </div>
  );
}
