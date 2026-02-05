import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Sparkles } from 'lucide-react';
import { usePremiumPersonalization } from '../hooks/usePremiumPersonalization';

interface PremiumCustomizationFormProps {
  onComplete: () => void;
}

export function PremiumCustomizationForm({ onComplete }: PremiumCustomizationFormProps) {
  const { customName: storedName, customMessage: storedMessage, setCustomName, setCustomMessage } = usePremiumPersonalization();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // Initialize from stored values
  useEffect(() => {
    if (storedName) setName(storedName);
    if (storedMessage) setMessage(storedMessage);
  }, [storedName, storedMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && message.trim()) {
      setCustomName(name.trim());
      setCustomMessage(message.trim());
      onComplete();
    }
  };

  return (
    <Card className="glass-strong glass-glow-strong border-2 border-white/20 max-w-2xl w-full animate-fade-in-scale">
      <CardHeader className="text-center space-y-4">
        <Sparkles className="w-16 h-16 mx-auto text-pink-400 animate-pulse-glow" />
        <CardTitle className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-300">
          Personalize Your Experience
        </CardTitle>
        <p className="text-foreground/70">Create your custom Valentine message</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="name" className="text-foreground/80">
              Custom Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Ananya"
              className="glass glass-glow text-lg py-6"
              required
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="message" className="text-foreground/80">
              Custom Valentine Message
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your heartfelt message here..."
              className="glass glass-glow min-h-[150px] text-lg"
              required
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={!name.trim() || !message.trim()}
            className="btn-3d w-full glass-strong glass-glow-strong py-6 text-xl disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Create My Valentine Experience
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
