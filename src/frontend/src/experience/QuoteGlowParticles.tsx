import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export function QuoteGlowParticles() {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    delay: number;
    duration: number;
    type: 'heart' | 'sparkle';
    size: number;
  }>>([]);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particleCount = prefersReducedMotion ? 5 : 15; // Reduced count for mobile performance
    
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      type: Math.random() > 0.5 ? 'heart' : 'sparkle' as 'heart' | 'sparkle',
      size: 12 + Math.random() * 12,
    }));
    
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft ambient glow layers */}
      <div className="absolute inset-0 bg-gradient-radial from-pink-500/10 via-transparent to-transparent animate-pulse-glow-soft" />
      <div className="absolute inset-0 bg-gradient-radial from-rose-400/5 via-transparent to-transparent animate-pulse-glow-soft" style={{ animationDelay: '1s' }} />
      
      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-quote-particle-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          {particle.type === 'heart' ? (
            <Heart
              className="text-pink-300/40"
              fill="currentColor"
              style={{ width: particle.size, height: particle.size }}
            />
          ) : (
            <Sparkles
              className="text-rose-300/40"
              style={{ width: particle.size, height: particle.size }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
