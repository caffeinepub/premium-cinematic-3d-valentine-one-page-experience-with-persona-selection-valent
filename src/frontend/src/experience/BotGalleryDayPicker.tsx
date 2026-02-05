import { useState } from 'react';

export type ValentineDay = 'rose' | 'propose' | 'hug' | 'teddy' | 'valentine';

interface DayCard {
  day: ValentineDay;
  imageUrl: string;
  label: string;
  emoji: string;
}

const DAY_CARDS: DayCard[] = [
  {
    day: 'rose',
    imageUrl: 'https://i.ibb.co/2kYhPpN/rose.png',
    label: 'Rose Day',
    emoji: '🌹'
  },
  {
    day: 'propose',
    imageUrl: 'https://i.ibb.co/CPQsjF3/propose.png',
    label: 'Propose Day',
    emoji: '💍'
  },
  {
    day: 'hug',
    imageUrl: 'https://i.ibb.co/DtFtNkn/hug.png',
    label: 'Hug Day',
    emoji: '🤗'
  },
  {
    day: 'teddy',
    imageUrl: 'https://i.ibb.co/zP7Ys71/teddy.png',
    label: 'Teddy Day',
    emoji: '🧸'
  },
  {
    day: 'valentine',
    imageUrl: 'https://i.ibb.co/3WBLF0D/valentine.png',
    label: 'Valentine',
    emoji: '💖'
  }
];

interface BotGalleryDayPickerProps {
  onSelectDay: (day: ValentineDay) => void;
}

export function BotGalleryDayPicker({ onSelectDay }: BotGalleryDayPickerProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const handleCardClick = (day: ValentineDay) => {
    onSelectDay(day);
  };

  const handleKeyDown = (e: React.KeyboardEvent, day: ValentineDay) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectDay(day);
    }
  };

  return (
    <div className="w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          Choose Your Valentine Day Adviser 💌
        </h2>
        <p className="text-white/80">
          Select a day to get personalized advice
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-5">
        {DAY_CARDS.map((card, index) => (
          <div
            key={card.day}
            role="button"
            tabIndex={0}
            aria-label={`Select ${card.label} adviser`}
            onClick={() => handleCardClick(card.day)}
            onKeyDown={(e) => handleKeyDown(e, card.day)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            className={`
              bot-gallery-card
              ${focusedIndex === index ? 'ring-4 ring-pink-400 ring-offset-2 ring-offset-transparent' : ''}
            `}
          >
            <img
              src={card.imageUrl}
              alt={`${card.label} adviser avatar`}
              className="bot-gallery-card-img"
            />
            <h3 className="bot-gallery-card-title">
              {card.emoji} {card.label}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
