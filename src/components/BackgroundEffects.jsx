import { useMemo } from 'react';
import '../styles/background.css';

export default function BackgroundEffects() {
  const particles = useMemo(
    () => Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${8 + Math.random() * 12}s`,
      size: `${2 + Math.random() * 3}px`,
    })),
    []
  );

  return (
    <div className="bg-effects" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-scan-full" />
      <div className="bg-data-stream bg-data-left" />
      <div className="bg-data-stream bg-data-right" />
      {particles.map((p) => (
        <span
          key={p.id}
          className={`bg-particle ${p.id % 2 === 0 ? 'particle-cyan' : 'particle-orange'}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
}
