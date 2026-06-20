import React, { createContext, useContext, useState, ReactNode } from 'react';

interface GameState {
  score: number;
}

interface GameContextType {
  state: GameState;
  setScore: (score: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>({ score: 0 });

  const setScore = (score: number) => setState((prev) => ({ ...prev, score }));

  return (
    <GameContext.Provider value={{ state, setScore }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
}
