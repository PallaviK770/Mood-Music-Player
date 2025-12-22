import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { MoodType } from '@/types/types';

interface ThemeContextType {
  mood: MoodType | null;
  setMood: (mood: MoodType | null) => void;
  isDark: boolean;
  toggleDark: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mood, setMoodState] = useState<MoodType | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Load theme preferences from localStorage
  useEffect(() => {
    const savedMood = localStorage.getItem('mood') as MoodType | null;
    const savedDark = localStorage.getItem('darkMode') === 'true';
    
    if (savedMood) {
      setMoodState(savedMood);
    }
    setIsDark(savedDark);
  }, []);

  // Apply theme classes to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all mood classes
    root.classList.remove(
      'mood-happy',
      'mood-calm',
      'mood-sad',
      'mood-energetic',
      'mood-romantic',
      'mood-focused',
      'mood-melancholic',
      'mood-excited'
    );

    // Add current mood class
    if (mood) {
      root.classList.add(`mood-${mood}`);
    }

    // Handle dark mode
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [mood, isDark]);

  const setMood = (newMood: MoodType | null) => {
    setMoodState(newMood);
    if (newMood) {
      localStorage.setItem('mood', newMood);
    } else {
      localStorage.removeItem('mood');
    }
  };

  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('darkMode', String(newDark));
  };

  return (
    <ThemeContext.Provider value={{ mood, setMood, isDark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
