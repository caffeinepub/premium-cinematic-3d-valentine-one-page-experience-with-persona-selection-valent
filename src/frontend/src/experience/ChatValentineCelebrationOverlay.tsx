import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { FireworkHeartBurst } from './FireworkHeartBurst';

interface ChatValentineCelebrationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToPayment: () => void;
  isPremium: boolean;
}

export function ChatValentineCelebrationOverlay({
  isOpen,
  onClose,
  onNavigateToPayment,
  isPremium,
}: ChatValentineCelebrationOverlayProps) {
  const [burstTrigger, setBurstTrigger] = useState(0);

  // Trigger firework burst when overlay opens
  useEffect(() => {
    if (isOpen) {
      setBurstTrigger((prev) => prev + 1);
    }
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Firework burst effect */}
      <FireworkHeartBurst trigger={burstTrigger} />

      <div
        className="love-celebration-overlay"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="celebration-title"
      >
        {/* Floating hearts background */}
        <div className="love-celebration-hearts">
          <div className="love-celebration-hearts-content" />
        </div>

        {/* Main card */}
        <div
          className="love-celebration-card"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          {/* Title */}
          <h2 id="celebration-title" className="love-celebration-title">
            💘 Yay! 💘
          </h2>

          {/* Message */}
          <div className="love-celebration-message">
            You just made my heart explode 💖
            <br />
            Happy Valentine's Day 🌸
          </div>

          {/* GIF */}
          <img
            src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
            alt="cute love gif"
            className="love-celebration-gif"
          />

          {/* Premium CTA - only show if not premium */}
          {!isPremium && (
            <Button
              onClick={onNavigateToPayment}
              className="btn-3d mt-4 w-full"
              style={{
                background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
                color: 'white',
                padding: '12px 25px',
                fontSize: '18px',
                borderRadius: '30px',
              }}
            >
              Unlock Custom Name & Message
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
