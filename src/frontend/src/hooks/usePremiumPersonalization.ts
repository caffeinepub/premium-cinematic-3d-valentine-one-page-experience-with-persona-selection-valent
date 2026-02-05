import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PremiumState {
  isPremium: boolean;
  customName: string;
  partnerName: string;
  customMessage: string;
  setCustomName: (name: string) => void;
  setPartnerName: (name: string) => void;
  setCustomMessage: (message: string) => void;
  setPremiumStatus: (isPremium: boolean) => void;
  loadFromBackend: (name: string, partnerName: string, message: string, isPremium: boolean) => void;
  reset: () => void;
}

export const usePremiumPersonalization = create<PremiumState>()(
  persist(
    (set) => ({
      isPremium: false,
      customName: '',
      partnerName: '',
      customMessage: '',
      setCustomName: (name) => 
        set({ customName: name }),
      setPartnerName: (name) =>
        set({ partnerName: name }),
      setCustomMessage: (message) => 
        set({ customMessage: message }),
      setPremiumStatus: (isPremium) =>
        set({ isPremium }),
      loadFromBackend: (name, partnerName, message, isPremium) =>
        set({ customName: name, partnerName, customMessage: message, isPremium }),
      reset: () => 
        set({ isPremium: false, customName: '', partnerName: '', customMessage: '' }),
    }),
    {
      name: 'valentine-premium',
    }
  )
);
