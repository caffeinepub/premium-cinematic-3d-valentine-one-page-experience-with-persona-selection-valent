import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface FireworkHeartBurstProps {
  trigger: number; // Change this value to trigger a new burst
}

interface HeartParticle {
  id: number;
  x: number;
  y: number;
}

export function FireworkHeartBurst({ trigger }: FireworkHeartBurstProps) {
  const [particles, setParticles] = useState<HeartParticle[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (trigger === 0) return;

    // Generate particles
    const particleCount = prefersReducedMotion ? 10 : 30;
    const newParticles: HeartParticle[] = Array.from({ length: particleCount }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 300,
      y: (Math.random() - 0.5) * 300,
    }));

    setParticles(newParticles);

    // Clean up particles after animation completes
    const cleanup = setTimeout(() => {
      setParticles([]);
    }, 1200);

    return () => clearTimeout(cleanup);
  }, [trigger, prefersReducedMotion]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 10000 }}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="firework-heart"
          style={{
            left: '50%',
            top: '50%',
            '--x': `${particle.x}px`,
            '--y': `${particle.y}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
