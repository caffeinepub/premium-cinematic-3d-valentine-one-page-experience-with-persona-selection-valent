import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Heart, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { usePremiumStatus } from '../hooks/usePremiumStatus';
import { usePremiumPersonalization } from '../hooks/usePremiumPersonalization';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useActor } from '../hooks/useActor';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { FireworkHeartBurst } from '../experience/FireworkHeartBurst';

interface HeroValentinePopupProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToCheckout: () => void;
  onNavigateToChatbot: () => void;
}

export function HeroValentinePopup({ isOpen, onClose, onNavigateToCheckout, onNavigateToChatbot }: HeroValentinePopupProps) {
  const [hasClickedYes, setHasClickedYes] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonEvading, setIsNoButtonEvading] = useState(false);
  const [localName, setLocalName] = useState('');
  const [localMessage, setLocalMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [heartBurstTrigger, setHeartBurstTrigger] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const { customName, customMessage, setCustomName, setCustomMessage } = usePremiumPersonalization();
  
  // Poll for premium status after YES is clicked and user is authenticated
  const { data: isPremium, refetch: refetchPremiumStatus } = usePremiumStatus({
    pollInterval: hasClickedYes && identity ? 2000 : 0,
    enabled: hasClickedYes && !!identity,
  });

  useEffect(() => {
    if (!isOpen) {
      setHasClickedYes(false);
      setIsNoButtonEvading(false);
      setNoButtonPosition({ x: 0, y: 0 });
      setLocalName('');
      setLocalMessage('');
    }
  }, [isOpen]);

  // Load existing personalization when premium is unlocked
  useEffect(() => {
    if (isPremium && actor && identity) {
      actor.getPersonalizedContent().then((content) => {
        if (content.personalizedName) {
          setCustomName(content.personalizedName);
          setLocalName(content.personalizedName);
        }
        if (content.personalizedMessage) {
          setCustomMessage(content.personalizedMessage);
          setLocalMessage(content.personalizedMessage);
        }
      }).catch(console.error);
    }
  }, [isPremium, actor, identity]);

  // Refetch premium status when returning to homepage
  useEffect(() => {
    if (isOpen && hasClickedYes && identity) {
      refetchPremiumStatus();
    }
  }, [isOpen, hasClickedYes, identity, refetchPremiumStatus]);

  const handleYesClick = () => {
    setHasClickedYes(true);
    // Trigger heart burst animation
    setHeartBurstTrigger(prev => prev + 1);
  };

  const evadeNoButton = () => {
    if (isNoButtonEvading) return;
    
    setIsNoButtonEvading(true);
    
    const buttonWidth = 120;
    const buttonHeight = 50;
    const margin = 20;
    
    const maxX = window.innerWidth - buttonWidth - margin;
    const maxY = window.innerHeight - buttonHeight - margin;
    
    const newX = Math.max(margin, Math.random() * maxX);
    const newY = Math.max(margin, Math.random() * maxY);
    
    setNoButtonPosition({ x: newX, y: newY });
    
    setTimeout(() => {
      setIsNoButtonEvading(false);
    }, 300);
  };

  const handleNoButtonInteraction = (e: React.MouseEvent | React.TouchEvent | React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    evadeNoButton();
  };

  const handleSaveCustomization = async () => {
    if (!actor || !identity) return;
    
    setIsSaving(true);
    try {
      await actor.setPersonalizedContent(
        localName.trim() || null,
        localMessage.trim() || null
      );
      
      // Update local store
      setCustomName(localName.trim());
      setCustomMessage(localMessage.trim());
      
      setIsSaving(false);
    } catch (error) {
      console.error('Failed to save personalization:', error);
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  const showPremiumCTA = hasClickedYes && (!identity || !isPremium);
  const showCustomizationInputs = hasClickedYes && identity && isPremium;

  // Choose between animated GIF and static PNG based on reduced motion preference
  const stickerSrc = prefersReducedMotion
    ? '/assets/generated/cute-yes-sticker-static.dim_256x256.png'
    : '/assets/generated/cute-yes-sticker-animated.dim_256x256.gif';

  const displayQuote = () => {
    if (showCustomizationInputs && (customName || customMessage)) {
      return (
        <div className="space-y-2">
          {customName && (
            <div className="text-2xl md:text-3xl font-bold text-white">
              {customName} ❤️
            </div>
          )}
          {customMessage && (
            <div className="text-lg md:text-xl text-white/90 italic">
              "{customMessage}"
            </div>
          )}
        </div>
      );
    }
    
    return (
      <div className="space-y-3">
        <div className="text-2xl md:text-3xl font-bold text-white">
          ❤️ I love you ❤️
        </div>
        <div className="text-lg md:text-xl text-white/90 italic">
          "Every moment with you is like a beautiful dream come true." 🌹
        </div>
      </div>
    );
  };

  const popupContent = (
    <>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 hero-popup-overlay animate-fade-in-cinematic">
        {/* Popup card */}
        <div className="hero-popup-card relative z-10 w-full max-w-md p-8 text-center space-y-6 animate-popup-appear">
          {!hasClickedYes ? (
            <>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Will you be my Valentine? ❤️
              </h2>

              <div className="flex justify-center gap-4 flex-wrap">
                <button
                  onClick={handleYesClick}
                  className="btn-3d hero-valentine-btn hero-valentine-btn-yes px-8 py-3 text-lg font-semibold"
                >
                  YES 💕
                </button>

                <button
                  ref={noButtonRef}
                  onMouseEnter={handleNoButtonInteraction}
                  onPointerDown={handleNoButtonInteraction}
                  onTouchStart={handleNoButtonInteraction}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  className="btn-3d hero-valentine-btn hero-valentine-btn-no px-8 py-3 text-lg font-semibold"
                  style={
                    isNoButtonEvading
                      ? {
                          position: 'fixed',
                          left: `${noButtonPosition.x}px`,
                          top: `${noButtonPosition.y}px`,
                          transition: 'all 0.3s ease',
                          zIndex: 10000,
                        }
                      : undefined
                  }
                >
                  NO 😄
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="hero-valentine-quote animate-fade-in-scale mb-6">
                {displayQuote()}
                
                {/* Cute sticker/GIF after YES */}
                <div className="flex justify-center pt-4">
                  <img 
                    src={stickerSrc}
                    alt="Cute celebration sticker"
                    className="w-24 h-24 md:w-32 md:h-32 object-contain"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {/* Always show "Go to Chat Bot" button after YES */}
                <Button
                  onClick={onNavigateToChatbot}
                  className="btn-3d w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-6 text-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Go to Chat Bot 💌
                </Button>

                {showPremiumCTA && (
                  <Button
                    onClick={onNavigateToCheckout}
                    variant="outline"
                    className="btn-3d w-full glass border-2 border-white/30 text-white hover:glass-strong hover:text-white font-semibold py-6 text-lg"
                  >
                    ✨ Unlock Custom Name & Message (₹50)
                  </Button>
                )}

                {showCustomizationInputs && (
                  <div className="space-y-4 text-left">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/90">Custom Name</label>
                      <Input
                        type="text"
                        placeholder="Enter Name"
                        value={localName}
                        onChange={(e) => setLocalName(e.target.value)}
                        className="glass border-white/30 focus:border-pink-400 focus:ring-pink-400 text-white placeholder:text-white/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/90">Custom Message</label>
                      <Textarea
                        placeholder="Enter Message"
                        value={localMessage}
                        onChange={(e) => setLocalMessage(e.target.value)}
                        rows={3}
                        className="glass border-white/30 focus:border-pink-400 focus:ring-pink-400 text-white placeholder:text-white/50"
                      />
                    </div>
                    <Button
                      onClick={handleSaveCustomization}
                      disabled={isSaving || (!localName.trim() && !localMessage.trim())}
                      className="btn-3d w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-3"
                    >
                      {isSaving ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Saving...
                        </span>
                      ) : (
                        'Save'
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Decorative hearts */}
          <div className="absolute -top-4 -right-4 opacity-20">
            <Heart className="w-16 h-16 text-pink-300" fill="currentColor" />
          </div>
          <div className="absolute -bottom-4 -left-4 opacity-20">
            <Heart className="w-12 h-12 text-pink-300" fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Heart burst animation overlay */}
      <FireworkHeartBurst trigger={heartBurstTrigger} />
    </>
  );

  return createPortal(popupContent, document.body);
}
