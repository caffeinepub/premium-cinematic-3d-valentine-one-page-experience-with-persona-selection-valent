export const valentineDays = [
  'Rose Day',
  'Propose Day',
  'Chocolate Day',
  'Teddy Day',
  'Promise Day',
  'Hug Day',
  'Kiss Day',
  'Gift Day',
  'Valentine\'s Day',
] as const;

export type ValentineDay = typeof valentineDays[number];

export function detectValentineDay(): ValentineDay {
  const now = new Date();
  const month = now.getMonth();
  const date = now.getDate();
  
  // February
  if (month === 1) {
    if (date === 7) return 'Rose Day';
    if (date === 8) return 'Propose Day';
    if (date === 9) return 'Chocolate Day';
    if (date === 10) return 'Teddy Day';
    if (date === 11) return 'Promise Day';
    if (date === 12) return 'Hug Day';
    if (date === 13) return 'Kiss Day';
    if (date === 14) return 'Valentine\'s Day';
  }
  
  return 'Valentine\'s Day';
}
