import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Sparkles, X } from 'lucide-react';
import { usePersona } from '../hooks/usePersona';
import { valentineDays, type ValentineDay } from './valentineWeek';
import { getDayContent } from './dayContent';

interface ValentineGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuestion: () => void;
  selectedDay: ValentineDay;
  onDayChange: (day: ValentineDay) => void;
  isQuestionModalOpen?: boolean;
}

export function ValentineGuide({ 
  isOpen, 
  onClose, 
  onOpenQuestion, 
  selectedDay, 
  onDayChange,
  isQuestionModalOpen = false 
}: ValentineGuideProps) {
  const { persona } = usePersona();

  if (!isOpen) return null;

  const dayContent = getDayContent(selectedDay, persona);

  const handleAskQuestion = () => {
    onOpenQuestion();
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 valentine-guide-container"
      style={{ 
        zIndex: isQuestionModalOpen ? 40 : 50,
        pointerEvents: 'none'
      }}
    >
      <div 
        className={`w-full max-w-2xl animate-fade-in-scale ${
          isQuestionModalOpen ? 'pointer-events-none opacity-50' : 'pointer-events-auto'
        }`}
        style={{
          transition: 'opacity 0.3s ease-in-out'
        }}
      >
        <Card className="glass-strong glass-glow-strong border-2 border-white/20">
          <CardHeader className="border-b border-white/10 flex flex-row items-center justify-between">
            <CardTitle className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-300 flex items-center gap-2">
              <Heart className="w-6 h-6 text-pink-400 animate-pulse-glow" fill="currentColor" />
              Your Valentine Guide
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-white/10"
              disabled={isQuestionModalOpen}
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-3">
              <label className="text-sm text-foreground/70">Celebrating</label>
              <Select 
                value={selectedDay} 
                onValueChange={(value) => onDayChange(value as ValentineDay)}
                disabled={isQuestionModalOpen}
              >
                <SelectTrigger className="glass glass-glow">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-strong">
                  {valentineDays.map((day) => (
                    <SelectItem key={day} value={day}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                <div className="glass glass-glow rounded-2xl p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-pink-300 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    {dayContent.title}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {dayContent.message}
                  </p>
                </div>

                {dayContent.recommendations.map((rec, index) => (
                  <div key={index} className="glass glass-glow rounded-2xl p-5 space-y-2 hover:scale-[1.02] transition-smooth">
                    <h4 className="font-semibold text-rose-300">{rec.title}</h4>
                    <p className="text-sm text-foreground/70 leading-relaxed">{rec.description}</p>
                  </div>
                ))}

                <Button
                  onClick={handleAskQuestion}
                  className="w-full glass-strong glass-glow-strong py-6 text-lg hover:scale-105 transition-smooth"
                  disabled={isQuestionModalOpen}
                >
                  <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                  Ask the Special Question
                </Button>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
