import { useState, useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Heart {
  id: number;
  x: number;
  y: number;
  speed: number;
}

export function CatchTheHeartsGame() {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>();
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Spawn hearts at intervals
  useEffect(() => {
    const spawnInterval = prefersReducedMotion ? 1500 : 500; // Slower spawn rate for reduced motion
    
    const spawnTimer = setInterval(() => {
      if (!gameAreaRef.current) return;
      
      const areaWidth = gameAreaRef.current.offsetWidth;
      const areaHeight = gameAreaRef.current.offsetHeight;
      
      const newHeart: Heart = {
        id: nextIdRef.current++,
        x: Math.random() * (areaWidth - 30),
        y: areaHeight,
        speed: prefersReducedMotion ? 0.5 : 1 + Math.random() * 2,
      };
      
      setHearts((prev) => [...(prev || []), newHeart]);
    }, spawnInterval);

    return () => clearInterval(spawnTimer);
  }, [prefersReducedMotion]);

  // Animate hearts upward
  useEffect(() => {
    if (prefersReducedMotion) {
      // For reduced motion, use slower CSS transitions instead of frame-by-frame updates
      return;
    }

    const animationFrame = setInterval(() => {
      setHearts((prev) => {
        if (!prev) return prev;
        
        return prev
          .map((heart) => ({
            ...heart,
            y: heart.y - heart.speed,
          }))
          .filter((heart) => heart.y > -30); // Remove hearts that left the screen
      });
    }, 16); // ~60fps

    return () => clearInterval(animationFrame);
  }, [prefersReducedMotion]);

  const handleHeartClick = (heartId: number) => {
    setScore((prev) => prev + 1);
    setHearts((prev) => prev?.filter((h) => h.id !== heartId));
  };

  return (
    <div className="max-w-md mx-auto text-center px-4 py-6">
      <h2 className="text-3xl font-bold mb-2 text-primary">
        💘 Catch the Hearts! 💘
      </h2>
      <p className="text-muted-foreground mb-4">
        Click on hearts to collect points ❤️
      </p>
      
      <div
        ref={gameAreaRef}
        className="relative w-full h-[300px] bg-gradient-to-b from-pink-100 to-pink-50 dark:from-pink-950/30 dark:to-pink-900/20 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-lg"
        style={{ touchAction: 'none' }}
      >
        {hearts?.map((heart) => (
          <button
            key={heart.id}
            onClick={() => handleHeartClick(heart.id)}
            className="absolute text-2xl cursor-pointer hover:scale-125 transition-transform focus:outline-none focus:ring-2 focus:ring-primary rounded-full"
            style={{
              left: `${heart.x}px`,
              top: prefersReducedMotion ? `${heart.y}px` : `${heart.y}px`,
              transition: prefersReducedMotion ? 'top 3s linear' : 'none',
            }}
            aria-label="Catch heart"
          >
            💖
          </button>
        ))}
      </div>
      
      <div className="mt-4 text-xl font-semibold">
        Score: <span className="text-primary text-2xl">{score}</span>
      </div>
    </div>
  );
}
