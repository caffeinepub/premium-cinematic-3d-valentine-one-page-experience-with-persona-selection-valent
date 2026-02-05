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
  blur: number;
}

export function ValentineThemeBackground() {
  const [hearts, setHearts] = useState<BackgroundHeart[]>([]);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Generate subtle blurred hearts for background
    const heartCount = prefersReducedMotion ? 8 : 20;
    
    const newHearts: BackgroundHeart[] = Array.from({ length: heartCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 100 + Math.random() * 20,
      delay: Math.random() * 10,
      duration: 20 + Math.random() * 15,
      size: 30 + Math.random() * 40,
      opacity: 0.08 + Math.random() * 0.12,
      blur: 8 + Math.random() * 12,
    }));
    
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Static gradient background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/valentine-theme-bg.dim_1080x1920.png)',
        }}
      />
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#4a0e4e] via-[#2d0a3d] to-[#1a0520]" />
      
      {/* Subtle vignette */}
      <div className="absolute inset-0 overlay-vignette" />
      
      {/* Floating blurred hearts */}
      <div className="absolute inset-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute"
            style={{
              left: `${heart.x}%`,
              bottom: `${heart.y}%`,
              animation: `float-up ${heart.duration}s linear infinite`,
              animationDelay: `${heart.delay}s`,
              opacity: heart.opacity,
            }}
          >
            <Heart
              className="text-pink-400"
              fill="currentColor"
              size={heart.size}
              style={{
                filter: `blur(${heart.blur}px)`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
