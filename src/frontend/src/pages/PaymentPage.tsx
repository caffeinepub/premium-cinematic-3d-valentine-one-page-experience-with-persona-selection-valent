import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, AlertCircle, ArrowLeft } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useActor } from '../hooks/useActor';
import { usePremiumPersonalization } from '../hooks/usePremiumPersonalization';
import { ValentineThemeBackground } from '../components/ValentineThemeBackground';
import { PaymentVerificationStatusPanel } from '../experience/PaymentVerificationStatusPanel';
import { usePremiumStatus } from '../hooks/usePremiumStatus';
import { LoveRevealCelebrationOverlay } from '../experience/LoveRevealCelebrationOverlay';

interface PaymentPageProps {
  onSuccess: () => void;
  onBack: () => void;
}

export function PaymentPage({ onSuccess, onBack }: PaymentPageProps) {
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'verifying' | 'success' | 'timeout'>('idle');
  const [showSupportLink, setShowSupportLink] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const { identity, login, loginStatus } = useInternetIdentity();
  const { actor } = useActor();
  const { setPremiumStatus } = usePremiumPersonalization();

  // Poll premium status when verifying
  const { data: backendPremiumStatus } = usePremiumStatus({
    pollInterval: verificationStatus === 'verifying' ? 1000 : 0,
    enabled: verificationStatus === 'verifying',
  });

  // Handle premium status confirmation
  useEffect(() => {
    if (verificationStatus === 'verifying' && backendPremiumStatus === true) {
      setVerificationStatus('success');
      setPremiumStatus(true);
      setIsProcessing(false);
      
      // Show celebration overlay
      setShowCelebration(true);
    }
  }, [verificationStatus, backendPremiumStatus, setPremiumStatus]);

  const handleCelebrationComplete = () => {
    setShowCelebration(false);
    // Navigate to success after celebration
    onSuccess();
  };

  // Timeout handling
  useEffect(() => {
    if (verificationStatus === 'verifying') {
      const timeout = setTimeout(() => {
        setVerificationStatus('timeout');
        setShowSupportLink(true);
        setIsProcessing(false);
      }, 10000); // 10 seconds timeout

      return () => clearTimeout(timeout);
    }
  }, [verificationStatus]);

  const handlePayment = async () => {
    if (!identity || !actor) {
      return;
    }

    setIsProcessing(true);
    try {
      // Call backend to upgrade to premium
      await actor.upgradeToPremium();
      
      // Start verification process
      setVerificationStatus('verifying');
    } catch (error) {
      console.error('Premium upgrade failed:', error);
      alert('Failed to process payment. Please try again.');
      setIsProcessing(false);
    }
  };

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const isLoggingIn = loginStatus === 'logging-in';

  // Show verification panel when verifying, success, or timeout
  if (verificationStatus !== 'idle') {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4">
        <ValentineThemeBackground />
        
        {/* Love celebration overlay */}
        <LoveRevealCelebrationOverlay 
          isVisible={showCelebration}
          onComplete={handleCelebrationComplete}
        />
        
        <PaymentVerificationStatusPanel 
          status={verificationStatus === 'success' ? 'success' : verificationStatus === 'timeout' ? 'timeout' : 'verifying'}
          showSupportLink={showSupportLink}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* New theme background */}
      <ValentineThemeBackground />

      <Card className="hero-popup-card max-w-2xl w-full animate-popup-appear relative z-10">
        <CardHeader className="text-center space-y-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="btn-3d absolute left-4 top-4 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <CardTitle className="text-3xl md:text-4xl font-bold text-white pt-8">
            Pay ₹50 to Unlock Custom Name & Message
          </CardTitle>
          <p className="text-white/80">Make this Valentine's Day truly special and personalized</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Authentication warning */}
          {!identity && (
            <Alert className="glass border-white/30">
              <AlertCircle className="h-4 w-4 text-pink-300" />
              <AlertDescription className="text-white/90">
                Please sign in with Internet Identity to complete your purchase and unlock premium features.
              </AlertDescription>
            </Alert>
          )}

          {/* Product details */}
          <div className="glass-strong rounded-2xl p-6 space-y-3 border-2 border-white/20">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-white">Custom Valentine Name & Message</span>
              <span className="text-4xl font-bold text-pink-300">₹50</span>
            </div>
            <p className="text-sm text-white/70">
              One-time payment • Instant unlock • Lifetime access
            </p>
          </div>

          {/* QR Code Payment Section */}
          <div className="space-y-4">
            <p className="text-center text-white font-semibold text-lg">Scan QR Code to Pay</p>
            <div className="flex justify-center">
              <div className="glass-strong rounded-2xl p-4 border-2 border-white/20">
                <img 
                  src="/assets/generated/valentine-upi-qr.dim_768x768.png" 
                  alt="UPI Payment QR Code"
                  className="w-56 h-56 md:w-64 md:h-64 rounded-xl"
                />
              </div>
            </div>
            <p className="text-sm text-center text-white/80">
              Scan with any UPI app (Google Pay, PhonePe, Paytm, etc.)
            </p>
            <p className="text-xs text-center text-white/60">
              After payment, click the button below to unlock your premium features
            </p>
          </div>

          {/* Payment/Login button */}
          <div className="space-y-3">
            {!identity ? (
              <Button
                onClick={handleLogin}
                disabled={isLoggingIn}
                size="lg"
                className="btn-3d w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-6 text-lg font-semibold disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing In...
                  </span>
                ) : (
                  <span className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    <span>Sign In to Continue</span>
                  </span>
                )}
              </Button>
            ) : (
              <Button
                onClick={handlePayment}
                disabled={isProcessing}
                size="lg"
                className="btn-3d w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-6 text-lg font-semibold disabled:opacity-50"
              >
                <span className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5" />
                  <span>I've Completed Payment - Unlock Now</span>
                </span>
              </Button>
            )}
          </div>

          <p className="text-xs text-center text-white/60">
            Secure payment • Instant delivery • No hidden charges
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
