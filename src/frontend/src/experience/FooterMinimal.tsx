import { Heart } from 'lucide-react';

export function FooterMinimal() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-20 py-6 text-center pointer-events-none">
      <p className="text-sm text-foreground/50">
        Made with <Heart className="inline w-4 h-4 text-pink-400 mx-1" fill="currentColor" /> for Valentine's Day
      </p>
    </footer>
  );
}
