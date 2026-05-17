import { useMemo } from 'react';
import SpinningLogo from './SpinningLogo';
import '../styles/avatar.css';

const AVATAR_SRC = './assets/sibi-avatar.png';

export default function AvatarCenter() {
  const particles = useMemo(
    () => Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${20 + Math.random() * 60}%`,
      top: `${20 + Math.random() * 60}%`,
      delay: `${Math.random() * 3}s`,
      size: `${2 + Math.random() * 4}px`,
    })),
    []
  );

  return (
    <section className="avatar-center">
      <div className="avatar-stage">
        <div className="avatar-ring avatar-ring-outer" />
        <div className="avatar-ring avatar-ring-inner" />
        <div className="avatar-glow" />
        <div className="avatar-body-wrap">
          <div className="avatar-arc-waves">
            <span /><span /><span />
          </div>
          <div className="avatar-arc-reactor" />
          <div className="avatar-circuits">
            <span className="circuit-h" /><span className="circuit-v" />
            <span className="circuit-diag" />
          </div>
          <img src={AVATAR_SRC} alt="SIBI Avatar" className="avatar-image" />
          <div className="avatar-eyes">
            <div className="avatar-eye avatar-eye-left">
              <span className="avatar-eye-glow" />
              <span className="avatar-eye-lid" />
            </div>
            <div className="avatar-eye avatar-eye-right">
              <span className="avatar-eye-glow" />
              <span className="avatar-eye-lid" style={{ animationDelay: '0.15s' }} />
            </div>
          </div>
          <div className="avatar-scan" />
        </div>
        {particles.map((p) => (
          <span
            key={p.id}
            className="avatar-particle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>
      <SpinningLogo />
    </section>
  );
}
