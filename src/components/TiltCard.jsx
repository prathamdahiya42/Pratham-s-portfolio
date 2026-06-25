import { useRef, useState } from 'react';

export default function TiltCard({ children, className = '' }) {
  const ref  = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  function onMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientY - rect.top)  / rect.height - 0.5;
    const y = (e.clientX - rect.left) / rect.width  - 0.5;
    setTilt({ x: x * -12, y: y * 12 });
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width)  * 100,
      y: ((e.clientY - rect.top)  / rect.height) * 100,
    });
  }

  function onLeave() {
    setTilt({ x: 0, y: 0 });
    setGlowPos({ x: 50, y: 50 });
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02,1.02,1.02)`,
        transition: 'transform 0.15s ease-out',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '16px',
        background: '#0E1428',
        border: '1px solid rgba(108,99,255,0.15)',
      }}
      className={className}
    >
      {/* Mouse-following inner glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(circle 200px at ${glowPos.x}% ${glowPos.y}%, rgba(108,99,255,0.12), transparent 70%)`,
          transition: 'background 0.1s',
        }}
      />
      {children}
    </div>
  );
}
