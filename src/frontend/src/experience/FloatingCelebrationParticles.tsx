import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  type: 'heart' | 'sparkle';
  size: number;
  rotation: number;
}

export function FloatingCelebrationParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate 20 floating particles
    const newParticles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal position (%)
      y: Math.random() * 100, // Random vertical start position (%)
      delay: Math.random() * 2, // Random delay (0-2s)
      duration: 3 + Math.random() * 2, // Random duration (3-5s)
      type: Math.random() > 0.5 ? 'heart' : 'sparkle',
      size: 16 + Math.random() * 16, // Random size (16-32px)
      rotation: Math.random() * 360, // Random initial rotation
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-float-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          {particle.type === 'heart' ? (
            <Heart
              className="text-pink-300/60"
              fill="currentColor"
              size={particle.size}
              style={{
                transform: `rotate(${particle.rotation}deg)`,
                filter: 'drop-shadow(0 0 8px rgba(255, 105, 180, 0.4))',
              }}
            />
          ) : (
            <Sparkles
              className="text-rose-300/60"
              size={particle.size}
              style={{
                transform: `rotate(${particle.rotation}deg)`,
                filter: 'drop-shadow(0 0 8px rgba(255, 182, 193, 0.4))',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
