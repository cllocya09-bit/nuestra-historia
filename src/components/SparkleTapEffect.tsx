import React, { useEffect, useState, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  type: 'sparkle' | 'heart' | 'star' | 'circle';
  vx: number;
  vy: number;
  rotation: number;
}

const COLORS = [
  '#7dd3fc', // sky-300
  '#38bdf8', // sky-400
  '#bae6fd', // sky-200
  '#e0f2fe', // sky-100
  '#ffffff', // white
  '#60a5fa', // blue-400
];

const TYPES: ('sparkle' | 'heart' | 'star' | 'circle')[] = ['heart', 'sparkle', 'star', 'circle'];

export const SparkleTapEffect: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const spawnParticles = useCallback((clientX: number, clientY: number) => {
    // Generate 6 to 10 glowing sparkles per tap
    const count = 7 + Math.floor(Math.random() * 4);
    const newParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 1.2 + Math.random() * 2.8;
      const type = TYPES[Math.floor(Math.random() * TYPES.length)];
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size = type === 'heart' ? 14 + Math.random() * 10 : 10 + Math.random() * 8;

      newParticles.push({
        id: Date.now() + Math.random(),
        x: clientX,
        y: clientY,
        size,
        color,
        type,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2, // slight upward float
        rotation: (Math.random() - 0.5) * 45,
      });
    }

    setParticles((prev) => [...prev.slice(-40), ...newParticles]);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Don't trigger if clicked on interactive inputs (though there aren't many)
      spawnParticles(e.clientX, e.clientY);
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        spawnParticles(touch.clientX, touch.clientY);
      }
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('touchstart', handleTouch, { passive: true });

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, [spawnParticles]);

  // Clean up particles after animation (1s)
  useEffect(() => {
    if (particles.length === 0) return;

    const timeout = setTimeout(() => {
      setParticles([]);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [particles]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-float-sparkle"
          style={
            {
              left: `${p.x}px`,
              top: `${p.y}px`,
              '--tw-translate-x': `${p.vx * 35}px`,
              '--tw-translate-y': `${p.vy * 35}px`,
              '--tw-rotate': `${p.rotation}deg`,
            } as React.CSSProperties
          }
        >
          {p.type === 'heart' && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
              className="filter drop-shadow-[0_0_8px_rgba(56,189,248,0.9)]"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}

          {p.type === 'sparkle' && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
              className="filter drop-shadow-[0_0_10px_rgba(125,211,252,1)]"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          )}

          {p.type === 'star' && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
              className="filter drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          )}

          {p.type === 'circle' && (
            <div
              style={{
                width: `${p.size * 0.7}px`,
                height: `${p.size * 0.7}px`,
                backgroundColor: p.color,
              }}
              className="rounded-full blur-[0.5px] shadow-[0_0_10px_#38bdf8]"
            />
          )}
        </div>
      ))}
    </div>
  );
};
