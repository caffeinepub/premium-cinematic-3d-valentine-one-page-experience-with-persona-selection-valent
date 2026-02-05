import { useState } from 'react';
import { PersonaSelection } from '../experience/PersonaSelection';
import { BotGalleryDayPicker, ValentineDay } from '../experience/BotGalleryDayPicker';
import { ChatInterface } from '../components/ChatInterface';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { ValentineThemeBackground } from '../components/ValentineThemeBackground';

interface ChatBotPageProps {
  onBackToHomepage: () => void;
  onNavigateToPayment: () => void;
}

export function ChatBotPage({ onBackToHomepage, onNavigateToPayment }: ChatBotPageProps) {
  const [hasSelectedPersona, setHasSelectedPersona] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<'girl' | 'boy' | null>(null);
  const [hasSelectedDay, setHasSelectedDay] = useState(false);
  const [selectedDay, setSelectedDay] = useState<ValentineDay | null>(null);

  const handlePersonaSelect = (persona: 'girl' | 'boy') => {
    setSelectedPersona(persona);
    setHasSelectedPersona(true);
  };

  const handleDaySelect = (day: ValentineDay) => {
    setSelectedDay(day);
    setHasSelectedDay(true);
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-start">
      {/* New theme background */}
      <ValentineThemeBackground />

      {/* Back button */}
      <div className="fixed top-4 left-4 z-50">
        <Button
          onClick={onBackToHomepage}
          variant="outline"
          className="btn-3d glass hover:glass-strong border-white/30 text-white hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Homepage
        </Button>
      </div>

      {/* Header */}
      <header className="relative z-10 mt-20 text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
          Valentine Chat Bot Adviser 💌
        </h1>
        {!hasSelectedPersona && (
          <p className="text-lg text-white/80">Select your avatar below:</p>
        )}
      </header>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[400px] px-4 mt-6 mb-8">
        {!hasSelectedPersona ? (
          <PersonaSelection onSelect={handlePersonaSelect} isCompact />
        ) : !hasSelectedDay ? (
          <BotGalleryDayPicker onSelectDay={handleDaySelect} />
        ) : (
          <ChatInterface
            persona={selectedPersona!}
            selectedDay={selectedDay!}
            onReset={() => {
              setHasSelectedPersona(false);
              setHasSelectedDay(false);
            }}
            onNavigateToPayment={onNavigateToPayment}
          />
        )}
      </div>
    </div>
  );
}
