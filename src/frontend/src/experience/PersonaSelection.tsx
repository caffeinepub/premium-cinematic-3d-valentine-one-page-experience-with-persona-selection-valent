import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { usePersona } from '../hooks/usePersona';

interface PersonaSelectionProps {
  onSelect: (persona: 'girl' | 'boy') => void;
  isCompact?: boolean;
}

export function PersonaSelection({ onSelect, isCompact = false }: PersonaSelectionProps) {
  const { setPersona } = usePersona();

  const handleSelect = (persona: 'girl' | 'boy') => {
    setPersona(persona);
    onSelect(persona);
  };

  if (isCompact) {
    return (
      <div className="space-y-4 animate-fade-in-scale">
        <button
          onClick={() => handleSelect('girl')}
          className="w-full bg-white/95 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-pink-200"
        >
          <div className="flex items-center gap-4">
            <img
              src="/assets/generated/valentine-avatar-girl.dim_256x256.png"
              alt="Valentine Girl"
              className="w-16 h-16 rounded-full object-cover"
            />
            <span className="text-xl font-semibold text-gray-800">Valentine Girl 🌸</span>
          </div>
        </button>

        <button
          onClick={() => handleSelect('boy')}
          className="w-full bg-white/95 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-blue-200"
        >
          <div className="flex items-center gap-4">
            <img
              src="/assets/generated/valentine-avatar-boy.dim_256x256.png"
              alt="Valentine Boy"
              className="w-16 h-16 rounded-full object-cover"
            />
            <span className="text-xl font-semibold text-gray-800">Valentine Boy 💙</span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-4xl w-full space-y-8 animate-fade-in-scale">
        <h2 className="text-4xl md:text-6xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-300">
          Choose Your Valentine 💌
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <Card 
            className="glass-strong glass-glow cursor-pointer hover:scale-105 transition-smooth group overflow-hidden"
            onClick={() => handleSelect('girl')}
          >
            <CardContent className="p-0">
              <div className="aspect-square relative overflow-hidden">
                <img
                  src="/assets/generated/valentine-avatar-girl.dim_256x256.png"
                  alt="Valentine Girl"
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 via-transparent to-transparent" />
              </div>
              <div className="p-6 text-center">
                <Button
                  size="lg"
                  className="w-full glass glass-glow text-lg"
                >
                  💖 Valentine Girl
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="glass-strong glass-glow cursor-pointer hover:scale-105 transition-smooth group overflow-hidden"
            onClick={() => handleSelect('boy')}
          >
            <CardContent className="p-0">
              <div className="aspect-square relative overflow-hidden">
                <img
                  src="/assets/generated/valentine-avatar-boy.dim_256x256.png"
                  alt="Valentine Boy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent" />
              </div>
              <div className="p-6 text-center">
                <Button
                  size="lg"
                  className="w-full glass glass-glow text-lg"
                >
                  💙 Valentine Boy
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
