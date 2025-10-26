"use client";
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

interface PointsContextValue {
  points: number;
  goal: number;
  addPoints: (amount: number, reason?: string) => void;
}

const PointsContext = createContext<PointsContextValue | null>(null);

const STORAGE_KEY = 'portfolio_points_v1';
const DEFAULT_GOAL = 500;

export function PointsProvider({ children }: { children: React.ReactNode }) {
  const [points, setPoints] = useState<number>(0);
  const goal = DEFAULT_GOAL;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const value = Number(JSON.parse(raw));
        if (!Number.isNaN(value)) setPoints(value);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(points));
    } catch {}
  }, [points]);

  const addPoints = (amount: number, reason?: string) => {
    setPoints((p) => Math.min(p + amount, goal));
    if (reason) {
      const live = document.getElementById('points-live-region');
      if (live) live.textContent = `+${amount} points: ${reason}`;
    }
  };

  const value = useMemo(() => ({ points, goal, addPoints }), [points, goal]);

  return (
    <PointsContext.Provider value={value}>
      <div id="points-live-region" aria-live="polite" className="sr-only" />
      {children}
    </PointsContext.Provider>
  );
}

export function usePoints() {
  const ctx = useContext(PointsContext);
  if (!ctx) throw new Error('usePoints must be used within PointsProvider');
  return ctx;
}
