import type { ReactNode } from 'react';
import { useState } from 'react';

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  interactive?: boolean;
}

/**
 * Refractive dark liquid-glass surface with cursor-tracking caustic light
 * refraction and subtle rim sheen.
 */
export function LiquidGlassCard({
  children,
  className = '',
  strong = false,
  interactive = true,
}: LiquidGlassCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    setCoords({ x, y, active: true });
  };

  const handleLeave = () => {
    if (!interactive) return;
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`glass-sheen overflow-hidden rounded-3xl transition-all duration-300 ${
        strong ? 'liquid-glass-strong' : 'liquid-glass'
      } ${className}`}
    >
      {/* Dynamic cursor-reactive liquid caustic reflection */}
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(255, 224, 180, 0.14), rgba(234, 88, 12, 0.08) 38%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
}
