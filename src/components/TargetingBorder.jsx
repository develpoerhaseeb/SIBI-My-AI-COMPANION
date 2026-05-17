import { useState, useEffect, useMemo } from 'react';

const CYAN = '#00BFFF';
const ORANGE = '#FF6B00';

const frameStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none',
  zIndex: 9999,
};

function buildHorizontalTicks(length, edgeY, inwardDown) {
  const lines = [];
  const labels = [];
  for (let x = 0; x <= length; x += 50) {
    const isMajor = x % 100 === 0;
    const len = isMajor ? 10 : 5;
    const y1 = inwardDown ? edgeY : edgeY - len;
    const y2 = inwardDown ? edgeY + len : edgeY;
    lines.push(
      <line key={`h-${edgeY}-${x}`} x1={x} y1={y1} x2={x} y2={y2} stroke={CYAN} strokeWidth="1" />
    );
    if (x % 200 === 0) {
      labels.push(
        <text
          key={`h-lbl-${edgeY}-${x}`}
          x={x}
          y={inwardDown ? edgeY + 16 : edgeY - 6}
          fill={CYAN}
          fontSize="9"
          textAnchor="middle"
          fontFamily="monospace"
        >
          {x}
        </text>
      );
    }
  }
  return { lines, labels };
}

function buildVerticalTicks(length, edgeX, inwardRight) {
  const lines = [];
  const labels = [];
  for (let y = 0; y <= length; y += 50) {
    const isMajor = y % 100 === 0;
    const len = isMajor ? 10 : 5;
    const x1 = inwardRight ? edgeX : edgeX - len;
    const x2 = inwardRight ? edgeX + len : edgeX;
    lines.push(
      <line key={`v-${edgeX}-${y}`} x1={x1} y1={y} x2={x2} y2={y} stroke={CYAN} strokeWidth="1" />
    );
    if (y % 200 === 0) {
      labels.push(
        <text
          key={`v-lbl-${edgeX}-${y}`}
          x={inwardRight ? edgeX + 14 : edgeX - 6}
          y={y + 3}
          fill={CYAN}
          fontSize="9"
          textAnchor="middle"
          fontFamily="monospace"
        >
          {y}
        </text>
      );
    }
  }
  return { lines, labels };
}

export default function TargetingBorder() {
  const [size, setSize] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1920,
    h: typeof window !== 'undefined' ? window.innerHeight : 1080,
  });

  useEffect(() => {
    const update = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const { w, h } = size;

  const topScale = useMemo(() => buildHorizontalTicks(w, 0, true), [w]);
  const bottomScale = useMemo(() => buildHorizontalTicks(w, h, false), [w, h]);
  const leftScale = useMemo(() => buildVerticalTicks(h, 0, true), [h]);
  const rightScale = useMemo(() => buildVerticalTicks(h, w, false), [h, w]);

  return (
    <div style={frameStyle} aria-hidden="true">
      <svg width="100%" height="100%">
        {/* TOP LEFT */}
        <line x1="0" y1="20" x2="60" y2="20" stroke={ORANGE} strokeWidth="2" />
        <line x1="20" y1="0" x2="20" y2="60" stroke={ORANGE} strokeWidth="2" />

        {/* TOP RIGHT */}
        <line x1={w - 60} y1="20" x2={w} y2="20" stroke={ORANGE} strokeWidth="2" />
        <line x1={w - 20} y1="0" x2={w - 20} y2="60" stroke={ORANGE} strokeWidth="2" />

        {/* BOTTOM LEFT */}
        <line x1="0" y1={h - 20} x2="60" y2={h - 20} stroke={ORANGE} strokeWidth="2" />
        <line x1="20" y1={h - 60} x2="20" y2={h} stroke={ORANGE} strokeWidth="2" />

        {/* BOTTOM RIGHT */}
        <line x1={w - 60} y1={h - 20} x2={w} y2={h - 20} stroke={ORANGE} strokeWidth="2" />
        <line x1={w - 20} y1={h - 60} x2={w - 20} y2={h} stroke={ORANGE} strokeWidth="2" />

        {/* Scale ticks — top, bottom, left, right */}
        {topScale.lines}
        {topScale.labels}
        {bottomScale.lines}
        {bottomScale.labels}
        {leftScale.lines}
        {leftScale.labels}
        {rightScale.lines}
        {rightScale.labels}
      </svg>
    </div>
  );
}
