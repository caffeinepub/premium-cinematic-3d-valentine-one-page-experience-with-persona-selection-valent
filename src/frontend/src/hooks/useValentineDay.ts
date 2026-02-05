import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { detectValentineDay, type ValentineDay } from '../experience/valentineWeek';

interface ValentineDayState {
  selectedDay: ValentineDay;
  setSelectedDay: (day: ValentineDay) => void;
}

export const useValentineDay = create<ValentineDayState>()(
  persist(
    (set) => ({
      selectedDay: detectValentineDay(),
      setSelectedDay: (day) => set({ selectedDay: day }),
    }),
    {
      name: 'valentine-day',
    }
  )
);
