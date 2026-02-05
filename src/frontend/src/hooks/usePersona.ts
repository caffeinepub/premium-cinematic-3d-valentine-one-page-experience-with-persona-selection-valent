import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Persona = 'girl' | 'boy';

interface PersonaState {
  persona: Persona;
  setPersona: (persona: Persona) => void;
}

export const usePersona = create<PersonaState>()(
  persist(
    (set) => ({
      persona: 'girl',
      setPersona: (persona) => set({ persona }),
    }),
    {
      name: 'valentine-persona',
    }
  )
);
