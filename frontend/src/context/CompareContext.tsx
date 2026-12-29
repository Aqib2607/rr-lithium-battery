import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface CompareContextValue {
  compareIds: number[];
  maxItems: number;
  limitWarning: string | null;
  isSelected: (id: number) => boolean;
  toggleCompare: (id: number) => void;
  removeCompare: (id: number) => void;
  clearCompare: () => void;
}

const STORAGE_KEY = "rrlb_compare_v1";
const MAX_COMPARE_ITEMS = 4;
const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [limitWarning, setLimitWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as number[];
        if (Array.isArray(parsed)) setCompareIds(parsed.slice(0, MAX_COMPARE_ITEMS));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  const isSelected = (id: number) => compareIds.includes(id);

  const toggleCompare = (id: number) => {
    setLimitWarning(null);
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        setLimitWarning("Compare tray supports up to 4 SKUs at once.");
        return prev;
      }
      return [...prev, id];
    });
  };

  const removeCompare = (id: number) => {
    setLimitWarning(null);
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => {
    setLimitWarning(null);
    setCompareIds([]);
  };

  return (
    <CompareContext.Provider
      value={{
        compareIds,
        maxItems: MAX_COMPARE_ITEMS,
        limitWarning,
        isSelected,
        toggleCompare,
        removeCompare,
        clearCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return ctx;
}
