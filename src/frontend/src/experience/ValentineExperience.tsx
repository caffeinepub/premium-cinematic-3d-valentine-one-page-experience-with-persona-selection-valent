import { useState, useEffect } from 'react';
import { ValentineSceneCanvas } from '../three/ValentineSceneCanvas';
import { PersonaSelection } from './PersonaSelection';
import { ValentineGuide } from './ValentineGuide';
import { ValentineQuestionModal } from './ValentineQuestionModal';
import { PostYesMomentOverlay } from './PostYesMomentOverlay';
import { CheckoutStep } from './CheckoutStep';
import { PremiumCustomizationForm } from './PremiumCustomizationForm';
import { FooterMinimal } from './FooterMinimal';
import { ValentineThemeBackground } from '../components/ValentineThemeBackground';
import { usePremiumPersonalization } from '../hooks/usePremiumPersonalization';
import { usePersona } from '../hooks/usePersona';
import { useActor } from '../hooks/useActor';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { usePremiumStatus } from '../hooks/usePremiumStatus';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { ValentineDay } from './valentineWeek';

type ExperienceState = 'persona' | 'guide' | 'checkout' | 'customization' | 'final';

interface ValentineExperienceProps {
  startAtCheckout?: boolean;
}

export function ValentineExperience({ startAtCheckout = false }: ValentineExperienceProps) {
  const [state, setState] = useState<ExperienceState>(startAtCheckout ? 'checkout' : 'persona');
  const [showGuide, setShowGuide] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showPostYesMoment, setShowPostYesMoment] = useState(false);
  const [celebrationActive, setCelebrationActive] = useState(false);
  const [selectedDay, setSelectedDay] = useState<ValentineDay>('Valentine\'s Day');
  const [autoOpenTriggered, setAutoOpenTriggered] = useState(false);
  const [isPollingPremium, setIsPollingPremium] = useState(false);
  
  const { persona } = usePersona();
  const { isPremium, customName, customMessage, loadFromBackend, setPremiumStatus } = usePremiumPersonalization();
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Poll premium status after checkout (5 seconds max, check every 1 second)
  const { data: backendPremiumStatus } = usePremiumStatus({
    pollInterval: isPollingPremium ? 1000 : 0,
    enabled: isPollingPremium,
  });

  // Stop polling and update state when premium status is confirmed
  useEffect(() => {
    if (isPollingPremium && backendPremiumStatus === true) {
      setIsPollingPremium(false);
      setPremiumStatus(true);
      
      // Load personalized content from backend
      if (actor && identity) {
        actor.getPersonalizedContent().then((state) => {
          // Parse combined name field (format: "YourName ❤️ PartnerName")
          let yourName = '';
          let partnerName = '';
          if (state.personalizedName) {
            const parts = state.personalizedName.split(' ❤️ ');
            if (parts.length === 2) {
              yourName = parts[0];
              partnerName = parts[1];
            } else {
              yourName = state.personalizedName;
            }
          }
          
          loadFromBackend(
            yourName,
            partnerName,
            state.personalizedMessage || '',
            state.isPremium
          );
        }).catch(err => {
          console.error('Failed to load premium state:', err);
        });
      }
    }
  }, [isPollingPremium, backendPremiumStatus, setPremiumStatus, actor, identity, loadFromBackend]);

  // Auto-stop polling after 5 seconds
  useEffect(() => {
    if (isPollingPremium) {
      const timeout = setTimeout(() => {
        setIsPollingPremium(false);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [isPollingPremium]);

  // Sync premium state from backend on mount and when identity changes
  useEffect(() => {
    if (actor && identity) {
      actor.getPersonalizedContent().then((state) => {
        // Parse combined name field (format: "YourName ❤️ PartnerName")
        let yourName = '';
        let partnerName = '';
        if (state.personalizedName) {
          const parts = state.personalizedName.split(' ❤️ ');
          if (parts.length === 2) {
            yourName = parts[0];
            partnerName = parts[1];
          } else {
            yourName = state.personalizedName;
          }
        }
        
        loadFromBackend(
          yourName,
          partnerName,
          state.personalizedMessage || '',
          state.isPremium
        );
      }).catch(err => {
        console.error('Failed to load premium state:', err);
      });
    }
  }, [actor, identity, loadFromBackend]);

  // Auto-open modal after short delay when entering guide state
  useEffect(() => {
    if (state === 'guide' && !autoOpenTriggered) {
      const delay = prefersReducedMotion ? 500 : 2000;
      
      const timer = setTimeout(() => {
        setShowQuestion(true);
        setAutoOpenTriggered(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [state, autoOpenTriggered, prefersReducedMotion]);

  const handlePersonaSelected = () => {
    // Reset auto-open state when persona is selected
    setAutoOpenTriggered(false);
    setState('guide');
    setShowGuide(true);
  };

  const handleOpenQuestion = () => {
    setShowQuestion(true);
  };

  const handleYesClick = () => {
    // Trigger celebration effects and show post-YES moment overlay
    setCelebrationActive(true);
    setShowQuestion(false);
    setShowPostYesMoment(true);
  };

  const handlePostYesMomentComplete = () => {
    // After the romantic quote overlay completes
    setCelebrationActive(false);
    setShowPostYesMoment(false);
    
    // If already premium, stay in guide/final state
    if (isPremium) {
      setState('final');
    }
    // If not premium, the CTA button in overlay will handle navigation
  };

  const handleUpgradeClick = () => {
    setShowPostYesMoment(false);
    setState('checkout');
  };

  const handleCheckoutSuccess = async () => {
    // Mark user as premium in backend
    if (!identity) {
      console.error('User must be signed in to upgrade to premium');
      return;
    }

    if (actor) {
      try {
        await actor.upgradeToPremium();
        
        // Start polling to confirm premium status
        setIsPollingPremium(true);
        
        // Move to customization step
        setState('customization');
      } catch (err) {
        console.error('Failed to upgrade to premium:', err);
      }
    }
  };

  const handleCustomizationComplete = async () => {
    // Save personalization to backend
    if (actor && identity && customName && customMessage) {
      try {
        await actor.setPersonalizedContent(
          customName || null,
          customMessage || null
        );
      } catch (err) {
        console.error('Failed to save personalization:', err);
      }
    }
    
    setState('final');
    setShowQuestion(true);
  };

  const handleSavePersonalizationFromModal = async (name: string, message: string) => {
    if (!identity) {
      console.error('User must be signed in to save personalization');
      return;
    }

    if (actor && isPremium) {
      try {
        await actor.setPersonalizedContent(name || null, message || null);
        // Parse the name if it contains the separator
        let yourName = name;
        let partnerName = '';
        if (name.includes(' ❤️ ')) {
          const parts = name.split(' ❤️ ');
          yourName = parts[0];
          partnerName = parts[1] || '';
        }
        loadFromBackend(yourName, partnerName, message, true);
      } catch (err) {
        console.error('Failed to save personalization:', err);
      }
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* New theme background */}
      <ValentineThemeBackground />

      {/* 3D Scene Background */}
      <ValentineSceneCanvas 
        celebrationActive={celebrationActive}
        selectedDay={selectedDay}
        customName={isPremium ? customName : undefined}
      />

      {/* UI Layer */}
      <div className="relative z-10 min-h-screen">
        {state === 'persona' && (
          <PersonaSelection onSelect={handlePersonaSelected} />
        )}

        {state === 'guide' && showGuide && (
          <ValentineGuide
            isOpen={showGuide}
            onClose={() => setShowGuide(false)}
            onOpenQuestion={handleOpenQuestion}
            selectedDay={selectedDay}
            onDayChange={setSelectedDay}
            isQuestionModalOpen={showQuestion}
          />
        )}

        {state === 'checkout' && (
          <CheckoutStep onSuccess={handleCheckoutSuccess} />
        )}

        {state === 'customization' && (
          <div className="flex items-center justify-center min-h-screen p-4">
            <PremiumCustomizationForm onComplete={handleCustomizationComplete} />
          </div>
        )}

        {state === 'final' && isPremium && (
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="glass-strong glass-glow-strong rounded-3xl p-8 max-w-2xl text-center space-y-6 animate-fade-in-scale">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                {customName}, will you be my Valentine? ❤️
              </h2>
              {customMessage && (
                <p className="text-lg text-white/90 leading-relaxed animate-slide-up">
                  {customMessage}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Question modal - rendered via portal to document.body for guaranteed top layering */}
        <ValentineQuestionModal
          isOpen={showQuestion}
          onClose={() => setShowQuestion(false)}
          onYes={handleYesClick}
          isPremium={isPremium}
          customName={isPremium ? customName : undefined}
          customMessage={isPremium ? customMessage : undefined}
          onUpgradeClick={handleUpgradeClick}
          onSavePersonalization={handleSavePersonalizationFromModal}
        />

        {/* Post-YES romantic moment overlay */}
        <PostYesMomentOverlay 
          isVisible={showPostYesMoment}
          onComplete={handlePostYesMomentComplete}
          isPremium={isPremium}
          onUpgradeClick={handleUpgradeClick}
        />

        <FooterMinimal />
      </div>
    </div>
  );
}
