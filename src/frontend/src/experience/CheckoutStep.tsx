import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, AlertCircle } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { PaymentVerificationStatusPanel } from './PaymentVerificationStatusPanel';
import { usePremiumStatus } from '../hooks/usePremiumStatus';
import { usePremiumPersonalization } from '../hooks/usePremiumPersonalization';
import { LoveRevealCelebrationOverlay } from './LoveRevealCelebrationOverlay';

interface CheckoutStepProps {
  onSuccess: () => void;
}

export function CheckoutStep({ onSuccess }: CheckoutStepProps) {
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'verifying' | 'success' | 'timeout'>('idle');
  const [showSupportLink, setShowSupportLink] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const { identity, login, loginStatus } = useInternetIdentity();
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
    // Navigate to next step after celebration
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

  const handlePayment = () => {
    if (!identity) {
      return;
    }

    setIsProcessing(true);
    // Start verification process
    setVerificationStatus('verifying');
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
      <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in-cinematic">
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
    <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in-cinematic">
      <Card className="glass-strong glass-glow-strong border-2 border-white/20 max-w-3xl w-full animate-scale-in-cinematic">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-300">
            Complete Your Purchase
          </CardTitle>
          <p className="text-foreground/70">Unlock your personalized Valentine experience</p>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Authentication warning */}
          {!identity && (
            <Alert className="glass glass-glow border-pink-500/30">
              <AlertCircle className="h-4 w-4 text-pink-400" />
              <AlertDescription className="text-foreground/80">
                Please sign in with Internet Identity to complete your purchase and unlock premium features.
              </AlertDescription>
            </Alert>
          )}

          {/* Product details */}
          <div className="glass glass-glow rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg text-foreground/80">Custom Valentine Name & Message</span>
              <span className="text-3xl font-bold text-pink-300">₹50</span>
            </div>
            <p className="text-sm text-foreground/60">
              One-time payment • Instant unlock • Lifetime access
            </p>
          </div>

          {/* QR Code Payment Section */}
          <div className="space-y-4">
            <p className="text-center text-foreground/70 font-medium">Scan to Pay</p>
            <div className="flex justify-center">
              <div className="qr-frame glass glass-glow rounded-2xl p-4 bg-white/10">
                <img 
                  src="/assets/generated/valentine-upi-qr.dim_768x768.png" 
                  alt="UPI Payment QR Code"
                  className="w-48 h-48 md:w-64 md:h-64 rounded-xl"
                />
              </div>
            </div>
            <p className="text-xs text-center text-foreground/50">
              Scan with any UPI app (Google Pay, PhonePe, Paytm, etc.)
            </p>
          </div>

          {/* Payment/Login button */}
          <div className="space-y-3">
            {!identity ? (
              <Button
                onClick={handleLogin}
                disabled={isLoggingIn}
                size="lg"
                className="btn-3d w-full glass-strong glass-glow-strong py-6 text-lg hover:scale-105 transition-smooth disabled:opacity-50"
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
                className="btn-3d w-full glass-strong glass-glow-strong py-6 text-lg hover:scale-105 transition-smooth disabled:opacity-50"
              >
                <span className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5" />
                  <span>I've Completed Payment</span>
                </span>
              </Button>
            )}
          </div>

          <p className="text-xs text-center text-foreground/50">
            Secure payment • Instant delivery • No hidden charges
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
