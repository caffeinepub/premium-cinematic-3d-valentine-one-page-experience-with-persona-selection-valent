import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ChatValentineCelebrationOverlay } from '../experience/ChatValentineCelebrationOverlay';
import { usePremiumPersonalization } from '../hooks/usePremiumPersonalization';
import { useGetPersonalizedContent, useSetPersonalizedContent } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { ValentineDay } from '../experience/BotGalleryDayPicker';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

interface ChatInterfaceProps {
  persona: 'girl' | 'boy' | 'adviser';
  selectedDay: ValentineDay;
  onReset?: () => void;
  onNavigateToPayment: () => void;
}

const AVATAR_URLS = {
  girl: '/assets/generated/valentine-avatar-girl.dim_256x256.png',
  boy: '/assets/generated/valentine-avatar-boy.dim_256x256.png',
  adviser: '/assets/generated/valentine-avatar-girl.dim_256x256.png' // Default to girl avatar for adviser
};

const DAY_LABELS: Record<ValentineDay, string> = {
  rose: 'Rose Day',
  propose: 'Propose Day',
  hug: 'Hug Day',
  teddy: 'Teddy Day',
  valentine: "Valentine's Day"
};

const VALENTINE_WEEK_ADVICE: Record<ValentineDay | 'gift', string> = {
  rose: "🌹 Rose Day: Give a single rose with a handwritten note.",
  propose: "💍 Propose Day: Speak honestly, calmly, and from your heart.",
  hug: "🤗 Hug Day: Warm hugs show care and comfort.",
  teddy: "🧸 Teddy Day: Gift a soft teddy with a cute message.",
  gift: "🎁 Gift ideas: Chocolates, handwritten letter, personalized item",
  valentine: "💖 Valentine's Day: Spend time together, presence matters more than gifts."
};

export function ChatInterface({ persona, selectedDay, onReset, onNavigateToPayment }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [askedValentine, setAskedValentine] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showCustomPreview, setShowCustomPreview] = useState(false);
  const [yourName, setYourName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [customMsg, setCustomMsg] = useState('');
  const [saveError, setSaveError] = useState('');
  const [hasShownGreeting, setHasShownGreeting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { identity } = useInternetIdentity();
  const { isPremium, setPremiumStatus } = usePremiumPersonalization();
  const { data: personalizedContent, isLoading: isLoadingContent } = useGetPersonalizedContent();
  const setPersonalizedMutation = useSetPersonalizedContent();

  const avatarUrl = AVATAR_URLS[persona];

  // Load personalization from backend when authenticated
  useEffect(() => {
    if (personalizedContent && identity) {
      setPremiumStatus(personalizedContent.isPremium);
      if (personalizedContent.personalizedName) {
        // Parse combined name field (format: "YourName ❤️ PartnerName")
        const parts = personalizedContent.personalizedName.split(' ❤️ ');
        if (parts.length === 2) {
          setYourName(parts[0]);
          setPartnerName(parts[1]);
        } else {
          setYourName(personalizedContent.personalizedName);
        }
      }
      if (personalizedContent.personalizedMessage) {
        setCustomMsg(personalizedContent.personalizedMessage);
      }
    }
  }, [personalizedContent, identity, setPremiumStatus]);

  // Show initial greeting when chat opens
  useEffect(() => {
    if (!hasShownGreeting) {
      setHasShownGreeting(true);
      const dayLabel = DAY_LABELS[selectedDay];
      const greetingMessage: Message = {
        id: `bot-greeting-${Date.now()}`,
        text: `Hi! 😊 I'm your ${dayLabel} adviser 💕 Ask me about gifts, ideas, or messages.`,
        sender: 'bot'
      };
      setMessages([greetingMessage]);
    }
  }, [hasShownGreeting, selectedDay]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getBotReply = (userMsg: string): { text: string; shouldShowOverlay: boolean } => {
    const msg = userMsg.toLowerCase().trim();

    // ===== GREETINGS =====
    if (msg === 'hi' || msg === 'hello' || msg === 'hey') {
      return {
        text: "Hi 😊 I'm your Valentine adviser. Ask me about gifts, ideas, or plans 💕",
        shouldShowOverlay: false
      };
    }

    // ===== DAY-WISE LOGIC (HIGHEST PRIORITY) =====
    // Check for specific day keywords
    for (const key in VALENTINE_WEEK_ADVICE) {
      if (msg.includes(key)) {
        return {
          text: VALENTINE_WEEK_ADVICE[key as keyof typeof VALENTINE_WEEK_ADVICE],
          shouldShowOverlay: false
        };
      }
    }

    // ===== GENERAL IDEAS/GIFT QUESTIONS - DEFAULT TO SELECTED DAY =====
    if (msg.includes('idea') || msg.includes('what should') || msg.includes('suggest') || msg.includes('help')) {
      return {
        text: VALENTINE_WEEK_ADVICE[selectedDay],
        shouldShowOverlay: false
      };
    }

    // ===== ASK VALENTINE QUESTION (ONLY FOR FLIRTING PERSONAS: girl/boy, NOT adviser) =====
    // Only trigger if persona is 'girl' or 'boy' and hasn't been asked yet
    if ((persona === 'girl' || persona === 'boy') && !askedValentine) {
      setAskedValentine(true);
      return {
        text: "💌 By the way… can I ask something sweet?\nWill you be my Valentine?",
        shouldShowOverlay: true
      };
    }

    // ===== DEFAULT RESPONSE =====
    return {
      text: "🌸 I'm here for Valentine advice 🌸 Ask me about any day, gift, or message idea 💕",
      shouldShowOverlay: false
    };
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputValue,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = inputValue;
    setInputValue('');

    // Get bot reply
    setTimeout(() => {
      const { text, shouldShowOverlay } = getBotReply(userInput);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        text,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMessage]);

      // Show overlay if Valentine question was asked
      if (shouldShowOverlay) {
        setTimeout(() => {
          setShowCelebration(true);
        }, 600);
      }
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleShowCustomMessage = async () => {
    if (!yourName.trim() || !partnerName.trim() || !customMsg.trim()) {
      setSaveError('Please fill all fields!');
      return;
    }

    setSaveError('');

    // Save to backend if authenticated and premium
    if (identity && isPremium) {
      try {
        const combinedName = `${yourName.trim()} ❤️ ${partnerName.trim()}`;
        await setPersonalizedMutation.mutateAsync({
          name: combinedName,
          message: customMsg.trim(),
        });
        setShowCustomPreview(true);
      } catch (error: any) {
        if (error.message?.includes('Only premium users')) {
          setSaveError('Only premium users can save personalized content.');
        } else {
          setSaveError('Failed to save personalization. Please try again.');
        }
      }
    } else {
      // Just show preview without saving
      setShowCustomPreview(true);
    }
  };

  return (
    <div className="w-full">
      {/* Chat container */}
      <div className="chatbot-container">
        {/* Messages area */}
        <div className="chatbot-messages" ref={scrollRef}>
          {messages.map((message) => (
            <div key={message.id}>
              {message.sender === 'bot' ? (
                <div className="chatbot-message-wrapper">
                  <img
                    src={avatarUrl}
                    alt={`${persona} avatar`}
                    className="chatbot-avatar"
                  />
                  <div className="chatbot-message chatbot-message-bot">
                    {message.text}
                  </div>
                </div>
              ) : (
                <div className="chatbot-message chatbot-message-user">
                  {message.text}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input area */}
        <div className="chatbot-input-container">
          <Input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="chatbot-input"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="btn-3d chatbot-send-btn"
          >
            Send
          </Button>
        </div>
      </div>

      {/* Premium customization form - shown when premium */}
      {isPremium && !isLoadingContent && (
        <div className="mt-6 p-6 glass-strong rounded-2xl border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 text-center">
            💖 Enter Custom Names & Message 💖
          </h3>
          <div className="space-y-4">
            <Input
              type="text"
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
              placeholder="Your Name"
              className="chatbot-input"
            />
            <Input
              type="text"
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              placeholder="Partner Name"
              className="chatbot-input"
            />
            <Input
              type="text"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Your Sweet Message"
              className="chatbot-input"
            />
            {saveError && (
              <p className="text-sm text-red-300 text-center">{saveError}</p>
            )}
            <Button
              onClick={handleShowCustomMessage}
              disabled={setPersonalizedMutation.isPending}
              className="btn-3d w-full"
              style={{
                background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
                color: 'white',
              }}
            >
              {setPersonalizedMutation.isPending ? 'Saving...' : 'Show Custom Message'}
            </Button>
          </div>
        </div>
      )}

      {/* Custom message preview dialog */}
      <Dialog open={showCustomPreview} onOpenChange={setShowCustomPreview}>
        <DialogContent className="glass-strong border-white/20">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center text-white">
              💖 Your Custom Valentine Message 💖
            </DialogTitle>
          </DialogHeader>
          <DialogDescription asChild>
            <div className="text-center space-y-4 py-4">
              <p className="text-3xl font-bold text-white">
                {yourName} ❤️ {partnerName}
              </p>
              <p className="text-lg text-white/90 italic">
                "{customMsg}"
              </p>
              <Button
                onClick={() => setShowCustomPreview(false)}
                className="btn-3d mt-4"
                style={{
                  background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
                  color: 'white',
                }}
              >
                Close
              </Button>
            </div>
          </DialogDescription>
        </DialogContent>
      </Dialog>

      {/* Valentine celebration overlay */}
      <ChatValentineCelebrationOverlay
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        onNavigateToPayment={onNavigateToPayment}
        isPremium={isPremium}
      />
    </div>
  );
}
