import type { ValentineDay } from './valentineWeek';
import type { Persona } from '../hooks/usePersona';

interface DayContent {
  title: string;
  message: string;
  recommendations: Array<{
    title: string;
    description: string;
  }>;
}

export function getDayContent(day: ValentineDay, persona: Persona): DayContent {
  const isGirl = persona === 'girl';
  
  const content: Record<ValentineDay, DayContent> = {
    'Rose Day': {
      title: '🌹 Rose Day',
      message: isGirl 
        ? 'Roses speak the language of love! Each color carries its own beautiful meaning. Let me help you choose the perfect one.'
        : 'Roses are timeless, my friend. The right color can say everything your heart feels. Let\'s find your perfect match.',
      recommendations: [
        {
          title: 'Red Roses',
          description: 'Deep love and passion. The classic choice that never fails to express true romantic feelings.',
        },
        {
          title: 'Pink Roses',
          description: 'Admiration and sweetness. Perfect for showing gentle affection and appreciation.',
        },
        {
          title: 'White Roses',
          description: 'Pure love and new beginnings. Ideal for expressing sincere, innocent feelings.',
        },
      ],
    },
    'Propose Day': {
      title: '💍 Propose Day',
      message: isGirl
        ? 'Today is about courage and vulnerability. Your heart knows what it wants to say. Let me help you find the words.'
        : 'This is your moment, champion. Confidence comes from the heart. Let\'s make sure your proposal is unforgettable.',
      recommendations: [
        {
          title: 'Speak from the Heart',
          description: 'Authenticity beats perfection. Share what makes them special to you in your own words.',
        },
        {
          title: 'Choose the Right Moment',
          description: 'Find a quiet, meaningful place where you both feel comfortable and connected.',
        },
        {
          title: 'Be Confident',
          description: 'Remember, they care about you. Your genuine feelings are what matter most.',
        },
      ],
    },
    'Chocolate Day': {
      title: '🍫 Chocolate Day',
      message: isGirl
        ? 'Chocolate is pure happiness wrapped in sweetness! Let\'s find the perfect treat to make their day special.'
        : 'Nothing says "I care" like good chocolate. Let me help you pick something that\'ll make them smile.',
      recommendations: [
        {
          title: 'Dark Chocolate',
          description: 'Rich and sophisticated. Perfect for someone with refined taste.',
        },
        {
          title: 'Handmade Chocolates',
          description: 'Artisan chocolates show extra thought and care. Look for local chocolatiers.',
        },
        {
          title: 'Chocolate with a Note',
          description: 'Pair your gift with a handwritten message for that personal touch.',
        },
      ],
    },
    'Teddy Day': {
      title: '🧸 Teddy Day',
      message: isGirl
        ? 'Teddy bears are timeless symbols of comfort and affection. Let\'s find one that speaks to your heart.'
        : 'A teddy bear might seem simple, but it\'s a lasting reminder of your care. Choose wisely, my friend.',
      recommendations: [
        {
          title: 'Classic Teddy',
          description: 'A soft, cuddly bear in their favorite color. Simple but always appreciated.',
        },
        {
          title: 'Personalized Bear',
          description: 'Add a custom message or their name for an extra special touch.',
        },
        {
          title: 'Teddy with Accessories',
          description: 'Bears holding hearts, flowers, or wearing cute outfits add personality.',
        },
      ],
    },
    'Promise Day': {
      title: '🤞 Promise Day',
      message: isGirl
        ? 'Promises are sacred bonds between hearts. Let\'s think of meaningful commitments you can truly keep.'
        : 'A promise is your word, and your word is everything. Let\'s make promises that strengthen your bond.',
      recommendations: [
        {
          title: 'Promise to Listen',
          description: 'Commit to truly hearing them, understanding their feelings, and being present.',
        },
        {
          title: 'Promise to Support',
          description: 'Be there through challenges and celebrate their victories, big and small.',
        },
        {
          title: 'Promise to Grow Together',
          description: 'Commit to learning, evolving, and building a beautiful future side by side.',
        },
      ],
    },
    'Hug Day': {
      title: '🤗 Hug Day',
      message: isGirl
        ? 'Hugs are the warmest language of love. They say "you\'re safe with me" without words.'
        : 'A genuine hug can say more than a thousand words. It\'s about connection and comfort.',
      recommendations: [
        {
          title: 'The Comfort Hug',
          description: 'Long, warm, and reassuring. Perfect for showing you care deeply.',
        },
        {
          title: 'The Surprise Hug',
          description: 'Unexpected moments of affection that brighten their day.',
        },
        {
          title: 'The "I\'m Here" Hug',
          description: 'A gentle embrace that says you\'re present and they\'re not alone.',
        },
      ],
    },
    'Kiss Day': {
      title: '💋 Kiss Day',
      message: isGirl
        ? 'Affection is beautiful when it\'s genuine and respectful. Let\'s celebrate emotional closeness.'
        : 'True intimacy comes from respect and connection. Let\'s focus on meaningful expressions of care.',
      recommendations: [
        {
          title: 'Forehead Kiss',
          description: 'A tender gesture that shows deep care, protection, and affection.',
        },
        {
          title: 'Hand Kiss',
          description: 'Classic and respectful, showing admiration and gentleness.',
        },
        {
          title: 'Emotional Connection',
          description: 'Remember, the best moments come from mutual respect and genuine feelings.',
        },
      ],
    },
    'Gift Day': {
      title: '🎁 Gift Day',
      message: isGirl
        ? 'The best gifts come from knowing what makes them smile. Let\'s find something truly special.'
        : 'A thoughtful gift shows you pay attention. Let\'s pick something that reflects who they are.',
      recommendations: [
        {
          title: 'Personalized Jewelry',
          description: 'A necklace, bracelet, or ring with their initials or a meaningful date.',
        },
        {
          title: 'Experience Gift',
          description: 'Concert tickets, a cooking class, or a day trip you can enjoy together.',
        },
        {
          title: 'Handmade Gift',
          description: 'Something you create yourself shows effort, thought, and genuine care.',
        },
      ],
    },
    'Valentine\'s Day': {
      title: '❤️ Valentine\'s Day',
      message: isGirl
        ? 'Today is the celebration of love in all its beautiful forms. Let\'s make it unforgettable.'
        : 'This is it, the big day! Let\'s make sure it\'s filled with joy, love, and memories.',
      recommendations: [
        {
          title: 'Plan a Special Date',
          description: 'A romantic dinner, a sunset walk, or a cozy movie night at home.',
        },
        {
          title: 'Express Your Feelings',
          description: 'Write a heartfelt letter or simply tell them what they mean to you.',
        },
        {
          title: 'Create Memories',
          description: 'Take photos, laugh together, and cherish every moment of this special day.',
        },
      ],
    },
  };
  
  return content[day];
}
