import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { FireworkHeartBurst } from './FireworkHeartBurst';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { LoveRevealCelebrationOverlay } from './LoveRevealCelebrationOverlay';

interface ValentineQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onYes: () => void;
  isPremium: boolean;
  customName?: string;
  customMessage?: string;
  onUpgradeClick?: () => void;
  onSavePersonalization?: (name: string, message: string) => Promise<void>;
}

export function ValentineQuestionModal({ 
  isOpen, 
  onClose, 
  onYes, 
  isPremium,
  customName,
  customMessage,
  onUpgradeClick,
  onSavePersonalization
}: ValentineQuestionModalProps) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [showQuote, setShowQuote] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; width: string; height: string; duration: string; delay: string }>>([]);
  const [editName, setEditName] = useState('');
  const [editMessage, setEditMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [fireworkTrigger, setFireworkTrigger] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const { identity } = useInternetIdentity();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Generate hearts once when modal opens
  useEffect(() => {
    if (isOpen && hearts.length === 0) {
      const newHearts = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        width: `${15 + Math.random() * 20}px`,
        height: `${15 + Math.random() * 20}px`,
        duration: `${4 + Math.random() * 4}s`,
        delay: `${Math.random() * 4}s`,
      }));
      setHearts(newHearts);
    }
  }, [isOpen, hearts.length]);

  const handleNoHover = () => {
    // Generate random position within safe bounds
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    const newX = Math.max(50, Math.random() * maxX);
    const newY = Math.max(50, Math.random() * maxY);
    
    setNoButtonPos({ x: newX, y: newY });
  };

  const handleNoInteraction = (e: React.MouseEvent | React.TouchEvent | React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleNoHover();
  };

  const handleYesClick = () => {
    setShowQuote(true);
    
    // Trigger firework burst
    setFireworkTrigger(Date.now());
    
    const quoteDelay = prefersReducedMotion ? 1500 : 2000;
    
    // Show celebration overlay after quote
    setTimeout(() => {
      setShowCelebration(true);
    }, quoteDelay);
  };

  const handleCelebrationComplete = () => {
    setShowCelebration(false);
    // Continue with the existing YES flow
    onYes();
  };

  const handleSaveCustomization = async () => {
    if (!identity) {
      alert('Please sign in to save your personalization');
      return;
    }

    if (editName.trim() && editMessage.trim() && onSavePersonalization) {
      setIsSaving(true);
      try {
        await onSavePersonalization(editName.trim(), editMessage.trim());
        setShowQuote(false);
        setEditName('');
        setEditMessage('');
      } catch (err) {
        console.error('Failed to save:', err);
        alert('Failed to save personalization. Please try again.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setNoButtonPos({ x: 0, y: 0 });
      setShowQuote(false);
      setEditName(customName || '');
      setEditMessage(customMessage || '');
      setShowCelebration(false);
    } else {
      // Clear hearts when modal closes
      setHearts([]);
    }
  }, [isOpen, customName, customMessage]);

  // Exact text as specified
  const questionText = 'Will you be my Valentine? ❤️';
  const quoteText = customMessage || 'You make my world brighter… I love you ❤️';

  if (!isOpen) return null;

  const modalContent = (
    <>
      {/* Firework heart burst effect */}
      <FireworkHeartBurst trigger={fireworkTrigger} />
      
      {/* Love celebration overlay */}
      <LoveRevealCelebrationOverlay 
        isVisible={showCelebration}
        onComplete={handleCelebrationComplete}
      />
      
      <div 
        className="valentine-popup-overlay fixed inset-0 flex items-center justify-center p-4 overflow-hidden"
        style={{ 
          zIndex: 9999,
          opacity: showCelebration ? 0.4 : 1,
          pointerEvents: showCelebration ? 'none' : 'auto',
          transition: 'opacity 0.3s ease'
        }}
      >
        {/* Floating hearts background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="heart-float absolute"
              style={{
                left: heart.left,
                width: heart.width,
                height: heart.height,
                animationDuration: heart.duration,
                animationDelay: heart.delay,
              }}
            />
          ))}
        </div>

        {/* Popup card */}
        <div 
          className="valentine-popup-card relative z-10 w-full max-w-[420px] p-8 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-2xl font-bold mb-5 text-valentine-primary">
            {questionText}
          </h2>
          
          <div className="flex gap-3 justify-center mb-5">
            <button
              onClick={handleYesClick}
              disabled={showQuote}
              className="btn-3d valentine-btn valentine-btn-yes px-6 py-2.5 text-base disabled:opacity-70 disabled:cursor-not-allowed"
            >
              YES 💕
            </button>
            
            <button
              ref={noButtonRef}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoInteraction}
              onPointerDown={handleNoInteraction}
              onClick={handleNoInteraction}
              className="btn-3d valentine-btn valentine-btn-no px-6 py-2.5 text-base"
              style={{
                position: noButtonPos.x !== 0 || noButtonPos.y !== 0 ? 'fixed' : 'relative',
                left: noButtonPos.x !== 0 ? `${noButtonPos.x}px` : 'auto',
                top: noButtonPos.y !== 0 ? `${noButtonPos.y}px` : 'auto',
                transition: 'none',
                zIndex: 10000,
              }}
              tabIndex={-1}
              aria-label="NO button - will escape on hover"
            >
              NO 😄
            </button>
          </div>

          <div 
            className="valentine-quote mt-5 text-lg text-valentine-primary"
            style={{
              opacity: showQuote ? 1 : 0,
              transition: 'opacity 0.5s ease',
            }}
          >
            {quoteText}
          </div>

          {/* Premium CTA or customization inputs */}
          {showQuote && (
            <div className="mt-6 space-y-4">
              {!isPremium && onUpgradeClick && (
                <Button
                  onClick={onUpgradeClick}
                  size="lg"
                  className="btn-3d w-full glass-strong glass-glow-strong"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Unlock Custom Name & Message (₹50)
                </Button>
              )}

              {isPremium && (
                <div className="space-y-4 text-left">
                  <div className="space-y-2">
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Enter Name"
                      className="glass glass-glow"
                    />
                  </div>
                  <div className="space-y-2">
                    <Textarea
                      value={editMessage}
                      onChange={(e) => setEditMessage(e.target.value)}
                      placeholder="Enter Message"
                      className="glass glass-glow min-h-[100px]"
                    />
                  </div>
                  <Button
                    onClick={handleSaveCustomization}
                    disabled={!editName.trim() || !editMessage.trim() || isSaving}
                    className="btn-3d w-full glass-strong glass-glow-strong disabled:opacity-50"
                  >
                    {isSaving ? 'Saving...' : 'Save'}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
}
