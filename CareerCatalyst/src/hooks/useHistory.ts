import { useState, useEffect } from 'react';
import { AnalysisResult } from '@/src/types';

export function useHistory() {
  const [history, setHistory] = useState<AnalysisResult[]>(() => {
    const saved = localStorage.getItem('audit_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('audit_history', JSON.stringify(history));
  }, [history]);

  const addToHistory = (result: AnalysisResult) => {
    setHistory(prev => [result, ...prev]);
  };

  const deleteFromHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  return {
    history,
    addToHistory,
    deleteFromHistory
  };
}
