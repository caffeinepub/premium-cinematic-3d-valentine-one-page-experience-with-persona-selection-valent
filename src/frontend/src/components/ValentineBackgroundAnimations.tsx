import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface BackgroundHeart {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

export function ValentineBackgroundAnimations() {
  const [hearts, setHearts] = useState<BackgroundHeart[]>([]);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Generate hearts for background animation
    const heartCount = prefersReducedMotion ? 5 : 15;
    
    const newHearts: BackgroundHeart[] = Array.from({ length: heartCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // Random horizontal position (%)
      y: 100 + Math.random() * 20, // Start below viewport
      delay: Math.random() * 8, // Stagger appearance (0-8s)
      duration: 15 + Math.random() * 10, // Slow float (15-25s)
      size: 20 + Math.random() * 20, // Size variation (20-40px)
      opacity: 0.1 + Math.random() * 0.15, // Subtle opacity (0.1-0.25)
    }));
    
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-background-heart-float"
          style={{
            left: `${heart.x}%`,
            bottom: `${heart.y}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            opacity: heart.opacity,
          }}
        >
          <Heart
            className="text-pink-300"
            fill="currentColor"
            size={heart.size}
            style={{
              filter: 'blur(1px)',
            }}
          />
        </div>
      ))}
    </div>
  );
}
