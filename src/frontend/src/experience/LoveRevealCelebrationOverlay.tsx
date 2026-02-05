import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface LoveRevealCelebrationOverlayProps {
  isVisible: boolean;
  onComplete: () => void;
}

export function LoveRevealCelebrationOverlay({ 
  isVisible, 
  onComplete 
}: LoveRevealCelebrationOverlayProps) {
  const [showCard, setShowCard] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isVisible) {
      // Show card with slight delay for dramatic effect
      const cardTimer = setTimeout(() => {
        setShowCard(true);
      }, 100);

      // Auto-complete after showing the overlay
      const completeTimer = setTimeout(() => {
        onComplete();
      }, prefersReducedMotion ? 3000 : 4000);

      return () => {
        clearTimeout(cardTimer);
        clearTimeout(completeTimer);
      };
    } else {
      setShowCard(false);
    }
  }, [isVisible, onComplete, prefersReducedMotion]);

  // Handle escape key and outside click
  useEffect(() => {
    if (!isVisible) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isVisible, onComplete]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onComplete();
    }
  };

  if (!isVisible) return null;

  const overlayContent = (
    <div 
      className="love-celebration-overlay"
      onClick={handleBackdropClick}
      style={{ zIndex: 10000 }}
    >
      {/* Floating hearts background */}
      <div className="love-celebration-hearts">
        <div className="love-celebration-hearts-content" />
      </div>

      {/* Centered card with pop-in animation */}
      {showCard && (
        <div 
          className="love-celebration-card"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="love-celebration-title">💘 Yayyy! 💘</h2>
          <p className="love-celebration-message">
            You just made my heart smile 💖<br />
            Every day feels warmer with you 🌸<br />
            Happy Valentine's Day 💕
          </p>
          
          {/* Cute GIF */}
          <img 
            src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
            alt="cute love gif"
            className="love-celebration-gif"
          />
        </div>
      )}
    </div>
  );

  return createPortal(overlayContent, document.body);
}
