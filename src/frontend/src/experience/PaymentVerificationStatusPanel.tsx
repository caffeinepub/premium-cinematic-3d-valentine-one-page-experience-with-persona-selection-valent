import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Loader2, ExternalLink } from 'lucide-react';

interface PaymentVerificationStatusPanelProps {
  status: 'verifying' | 'success' | 'timeout';
  showSupportLink?: boolean;
}

export function PaymentVerificationStatusPanel({ 
  status, 
  showSupportLink = false 
}: PaymentVerificationStatusPanelProps) {
  return (
    <Card className="glass-strong glass-glow-strong border-2 border-white/20 max-w-md w-full mx-auto">
      <CardHeader className="text-center space-y-4">
        {status === 'verifying' && (
          <>
            <div className="flex justify-center">
              <Loader2 className="w-16 h-16 text-pink-300 animate-spin" />
            </div>
            <CardTitle className="text-2xl font-bold text-white">
              🔄 Verifying your payment...
            </CardTitle>
            <p className="text-white/80">Please wait. This may take a few seconds.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="flex justify-center">
              <CheckCircle2 className="w-16 h-16 text-green-400" />
            </div>
            <CardTitle className="text-2xl font-bold text-white">
              ✅ Payment Verified!
            </CardTitle>
            <p className="text-white/80">Your custom name & message is unlocked 💖</p>
          </>
        )}

        {status === 'timeout' && (
          <>
            <div className="flex justify-center">
              <Loader2 className="w-16 h-16 text-pink-300 animate-spin" />
            </div>
            <CardTitle className="text-2xl font-bold text-white">
              🔄 Still checking...
            </CardTitle>
            <p className="text-white/80">Verification is taking longer than expected.</p>
          </>
        )}
      </CardHeader>

      {showSupportLink && status === 'timeout' && (
        <CardContent>
          <Alert className="glass border-white/30">
            <AlertDescription className="text-white/90 text-center">
              <p className="mb-2">Payment done but not unlocked?</p>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-pink-300 hover:text-pink-200 underline font-semibold"
              >
                Contact support 💬
                <ExternalLink className="w-4 h-4" />
              </a>
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
