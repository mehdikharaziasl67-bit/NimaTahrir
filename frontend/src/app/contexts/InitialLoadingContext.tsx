'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface InitialLoadingContextType {
  isInitialLoading: boolean;
  setIsInitialLoading: (loading: boolean) => void;
}

const InitialLoadingContext = createContext<InitialLoadingContextType | undefined>(undefined);

export function InitialLoadingProvider({ children }: { children: ReactNode }) {
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  return (
    <InitialLoadingContext.Provider value={{ isInitialLoading, setIsInitialLoading }}>
      {children}
    </InitialLoadingContext.Provider>
  );
}

export function useInitialLoading() {
  const context = useContext(InitialLoadingContext);
  if (context === undefined) {
    throw new Error('useInitialLoading must be used within an InitialLoadingProvider');
  }
  return context;
}