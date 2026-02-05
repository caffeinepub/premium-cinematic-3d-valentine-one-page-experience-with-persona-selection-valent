import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface PremiumUpsellCardProps {
  onUnlock: () => void;
}

export function PremiumUpsellCard({ onUnlock }: PremiumUpsellCardProps) {
  return (
    <Card className="glass-strong glass-glow-strong border-2 border-white/20 max-w-2xl w-full animate-fade-in-scale">
      <CardHeader className="text-center space-y-4 pb-4">
        <Sparkles className="w-16 h-16 mx-auto text-pink-400 animate-pulse-glow" />
        <CardTitle className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-300">
          Make it personal ✨
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <p className="text-lg text-foreground/80 leading-relaxed">
          Add a custom name and message that appears inside the Valentine heart.
        </p>
        
        <div className="glass glass-glow rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-foreground/70">Custom Name & Message</span>
            <span className="text-3xl font-bold text-pink-300">₹50</span>
          </div>
          <ul className="text-sm text-foreground/60 space-y-2 text-left">
            <li>✓ Personalized 3D heart with engraved name</li>
            <li>✓ Custom romantic message</li>
            <li>✓ Enhanced celebration effects</li>
            <li>✓ Saved forever in your experience</li>
          </ul>
        </div>

        <Button
          onClick={onUnlock}
          size="lg"
          className="w-full glass-strong glass-glow-strong py-6 text-xl hover:scale-105 transition-smooth"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Unlock for ₹50
        </Button>
      </CardContent>
    </Card>
  );
}
