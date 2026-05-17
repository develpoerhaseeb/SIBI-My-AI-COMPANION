import '../styles/logo.css';

const TICKS = 48;

export default function SpinningLogo() {
  return (
    <div className="jarvis-logo" aria-hidden="true">
      <div className="jarvis-ring jarvis-ring-outer">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={`o-${i}`}
            className={`jarvis-tick ${i % 2 === 0 ? 'tick-cyan' : 'tick-orange'}`}
            style={{ transform: `rotate(${i * (360 / TICKS)}deg)` }}
          />
        ))}
      </div>
      <div className="jarvis-ring jarvis-ring-inner">
        {Array.from({ length: TICKS / 2 }, (_, i) => (
          <span
            key={`i-${i}`}
            className={`jarvis-tick jarvis-tick-inner ${i % 2 === 0 ? 'tick-orange' : 'tick-cyan'}`}
            style={{ transform: `rotate(${i * (360 / (TICKS / 2))}deg)` }}
          />
        ))}
      </div>
      <span className="jarvis-logo-text">SIBI</span>
    </div>
  );
}
