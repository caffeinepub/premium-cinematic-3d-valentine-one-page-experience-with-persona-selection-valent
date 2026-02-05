import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { FloatingCelebrationParticles } from './FloatingCelebrationParticles';
import { ValentineBackgroundAnimations } from '../components/ValentineBackgroundAnimations';
import { QuoteGlowParticles } from './QuoteGlowParticles';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PostYesMomentOverlayProps {
  isVisible: boolean;
  onComplete: () => void;
  isPremium: boolean;
  onUpgradeClick?: () => void;
}

export function PostYesMomentOverlay({ 
  isVisible, 
  onComplete, 
  isPremium,
  onUpgradeClick 
}: PostYesMomentOverlayProps) {
  const [showQuote, setShowQuote] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isVisible) {
      // Delay quote appearance for cinematic effect
      const quoteTimer = setTimeout(() => {
        setShowQuote(true);
      }, 800);

      // Show CTA after quote for non-premium users
      const ctaTimer = setTimeout(() => {
        if (!isPremium) {
          setShowCTA(true);
        }
      }, 2500);

      // Auto-complete after showing everything
      const completeTimer = setTimeout(() => {
        onComplete();
      }, isPremium ? 3500 : 6000);

      return () => {
        clearTimeout(quoteTimer);
        clearTimeout(ctaTimer);
        clearTimeout(completeTimer);
      };
    } else {
      setShowQuote(false);
      setShowCTA(false);
    }
  }, [isVisible, onComplete, isPremium]);

  if (!isVisible) return null;

  // Use the Giphy URL provided by the user
  const gifUrl = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2Nmd3F6d2J2d2xkb2Z0NmJxMGZkN3Y5d2M1aHFwYzZ6d3JrY2M5ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/26BRv0ThflsHCqDrG/giphy.gif';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in-cinematic overlay-vignette celebration-confetti-burst">
      {/* Background hearts behind overlay */}
      <ValentineBackgroundAnimations />
      
      {/* Floating celebration particles */}
      <FloatingCelebrationParticles />
      
      <div className="glass-strong glass-glow-strong rounded-3xl p-8 md:p-12 max-w-3xl w-full text-center space-y-8 animate-scale-in-cinematic relative z-10">
        {/* Quote glow and particle ambience layer - behind content */}
        {showQuote && (
          <div className="absolute inset-0 -z-10 rounded-3xl overflow-hidden pointer-events-none">
            <QuoteGlowParticles />
          </div>
        )}
        
        {/* Animated heart icon */}
        <div className="flex justify-center">
          <Heart 
            className="w-24 h-24 md:w-32 md:h-32 text-pink-300 animate-heart-pulse-strong" 
            fill="currentColor" 
          />
        </div>

        {/* Updated celebration message with exact English copy */}
        {showQuote && (
          <div className="space-y-6 animate-slide-up-cinematic relative z-10">
            <h3 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-pink-200 leading-tight">
              💖 You just made my heart explode with happiness! 💖
            </h3>
            <p className="text-xl md:text-2xl font-semibold text-pink-200">
              Happy Valentine's Day 🌸
            </p>
            
            {/* Cute love GIF from Giphy */}
            <div className="flex justify-center pt-4">
              <img 
                src={gifUrl}
                alt="cute love gif"
                className="w-40 h-40 md:w-48 md:h-48 object-contain rounded-2xl"
                style={{ width: '160px' }}
              />
            </div>
          </div>
        )}

        {/* Premium CTA for non-premium users */}
        {showCTA && !isPremium && onUpgradeClick && (
          <div className="animate-fade-in-scale pt-4 relative z-10">
            <Button
              onClick={onUpgradeClick}
              size="lg"
              className="glass-strong glass-glow-strong px-8 py-6 text-lg hover:scale-105 transition-smooth"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Unlock Custom Name & Message (₹50)
            </Button>
          </div>
        )}

        {/* Ambient glow effect */}
        <div className="absolute inset-0 -z-20 rounded-3xl bg-gradient-to-br from-pink-500/20 via-rose-500/10 to-transparent blur-3xl animate-pulse-glow-soft pointer-events-none" />
      </div>
    </div>
  );
}
