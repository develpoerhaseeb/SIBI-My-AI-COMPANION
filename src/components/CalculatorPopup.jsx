import { useState } from 'react';
import '../styles/calculator.css';

function calculate(expr) {
  const safe = expr.replace(/[^0-9+\-*/().%\s]/g, '');
  if (!safe.trim()) return '';
  try {
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${safe})`)();
    return Number.isFinite(result) ? String(result) : 'ERROR';
  } catch {
    return 'ERROR';
  }
}

export default function CalculatorPopup({ onClose }) {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('');

  const press = (val) => {
    if (val === 'C') {
      setExpr('');
      setResult('');
    } else if (val === '=') {
      setResult(calculate(expr));
    } else {
      setExpr((e) => e + val);
    }
  };

  const keys = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+', 'C', '(', ')', '%'];

  return (
    <div className="calc-overlay">
      <div className="calc-popup panel-border">
        <header className="calc-header">
          <h2 className="glow-text">CALCULATOR</h2>
          <button type="button" onClick={onClose}>X</button>
        </header>
        <input className="calc-display" value={expr} readOnly placeholder="0" />
        <div className="calc-result">{result}</div>
        <div className="calc-keys">
          {keys.map((k) => (
            <button key={k} type="button" onClick={() => press(k)}>{k}</button>
          ))}
        </div>
        <p className="calc-hint">Shortcut: Ctrl+C</p>
      </div>
    </div>
  );
}