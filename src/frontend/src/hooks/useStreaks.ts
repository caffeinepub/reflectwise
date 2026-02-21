import { useState, useEffect } from 'react';

export function useStreaks() {
  // Placeholder implementation - will be enhanced with real data
  const [journalStreak, setJournalStreak] = useState(0);
  const [taskStreak, setTaskStreak] = useState(0);
  const [expenseStreak, setExpenseStreak] = useState(0);

  return {
    journalStreak,
    taskStreak,
    expenseStreak,
  };
}
