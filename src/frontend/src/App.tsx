import { useState, useEffect } from 'react';
import { HeroSection } from './sections/HeroSection';
import { HeroValentinePopup } from './sections/HeroValentinePopup';
import { ValentineThemeBackground } from './components/ValentineThemeBackground';
import { ChatBotPage } from './pages/ChatBotPage';
import { PaymentPage } from './pages/PaymentPage';
import { SiteHeartOverlay } from './components/SiteHeartOverlay';
import { CatchTheHeartsGame } from './components/CatchTheHeartsGame';

type AppView = 'homepage' | 'chatbot' | 'payment';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('homepage');
  const [showHeroPopup, setShowHeroPopup] = useState(false);

  // Auto-open popup when entering homepage view
  useEffect(() => {
    if (currentView === 'homepage') {
      // Small delay to ensure smooth transition
      const timer = setTimeout(() => {
        setShowHeroPopup(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      // Force close popup when leaving homepage
      setShowHeroPopup(false);
    }
  }, [currentView]);

  const handleNavigateToChatbot = () => {
    setShowHeroPopup(false);
    setCurrentView('chatbot');
  };

  const handleNavigateToCheckout = () => {
    setShowHeroPopup(false);
    setCurrentView('payment');
  };

  const handleBackToHomepage = () => {
    setCurrentView('homepage');
  };

  const handlePaymentSuccess = () => {
    // Return to homepage and popup will auto-open to show premium features
    setCurrentView('homepage');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Site-wide rotating 3D heart overlay - always visible */}
      <SiteHeartOverlay />

      {currentView === 'homepage' && (
        <>
          {/* New theme background */}
          <ValentineThemeBackground />
          
          <HeroSection onEnterExperience={() => {}} />
          
          {/* Mini-game section */}
          <section className="relative z-10 py-12">
            <CatchTheHeartsGame />
          </section>
          
          <HeroValentinePopup
            isOpen={showHeroPopup}
            onClose={() => setShowHeroPopup(false)}
            onNavigateToCheckout={handleNavigateToCheckout}
            onNavigateToChatbot={handleNavigateToChatbot}
          />
        </>
      )}

      {currentView === 'chatbot' && (
        <ChatBotPage
          onBackToHomepage={handleBackToHomepage}
          onNavigateToPayment={handleNavigateToCheckout}
        />
      )}

      {currentView === 'payment' && (
        <PaymentPage
          onSuccess={handlePaymentSuccess}
          onBack={handleBackToHomepage}
        />
      )}
    </div>
  );
}

export default App;
