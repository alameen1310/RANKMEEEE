import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ExamType = 'JAMB' | 'WAEC' | 'Post-UTME' | 'NECO';

interface UserProgress {
  onboardingComplete: boolean;
  selectedExam: ExamType | null;
  targetScore: number;
  subjects: string[];
  streak: number;
  xp: number;
  rank: number;
}

interface AppContextType {
  user: UserProgress;
  setUser: React.Dispatch<React.SetStateAction<UserProgress>>;
  completeOnboarding: (data: Partial<UserProgress>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProgress>({
    onboardingComplete: false,
    selectedExam: 'JAMB',
    targetScore: 280,
    subjects: ['Mathematics', 'English', 'Physics'],
    streak: 12,
    xp: 12450,
    rank: 452,
  });

  const completeOnboarding = (data: Partial<UserProgress>) => {
    setUser(prev => ({ ...prev, ...data, onboardingComplete: true }));
  };

  return (
    <AppContext.Provider value={{ user, setUser, completeOnboarding }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
