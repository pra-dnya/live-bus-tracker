import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

interface BusSelectionContextType {
  selectedBusIds: Set<string>;
  setSelectedBusIds: React.Dispatch<React.SetStateAction<Set<string>>>;
  isSelectionComplete: boolean;
  confirmSelection: () => void;
  editSelection: () => void;
  resetForLogout: () => void;
}

const BusSelectionContext = createContext<BusSelectionContextType | undefined>(undefined);

export const BusSelectionProvider = ({ children }: { children: ReactNode }) => {
  const [selectedBusIds, setSelectedBusIds] = useState<Set<string>>(new Set());
  const [isSelectionComplete, setIsSelectionComplete] = useState(false);

  const confirmSelection = useCallback(() => {
    setIsSelectionComplete(true);
  }, []);
  
  const editSelection = useCallback(() => {
    setIsSelectionComplete(false);
  }, []);
  
  const resetForLogout = useCallback(() => {
    setSelectedBusIds(new Set());
    setIsSelectionComplete(false);
  }, []);

  return (
    <BusSelectionContext.Provider value={{ selectedBusIds, setSelectedBusIds, isSelectionComplete, confirmSelection, editSelection, resetForLogout }}>
      {children}
    </BusSelectionContext.Provider>
  );
};

export const useBusSelection = () => {
  const context = useContext(BusSelectionContext);
  if (context === undefined) {
    throw new Error('useBusSelection must be used within a BusSelectionProvider');
  }
  return context;
};