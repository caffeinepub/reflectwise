import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { JournalEntry, Expense } from '../backend';

export function useAddJournalEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ content, moodScore }: { content: string; moodScore: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addJournalEntry(content, BigInt(moodScore));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journalEntries'] });
      queryClient.invalidateQueries({ queryKey: ['allData'] });
    },
  });
}

export function useGetJournalEntry(date: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<JournalEntry | null>({
    queryKey: ['journalEntry', date.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getJournalEntryByDay(date);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddTask() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, category }: { title: string; category: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addTask(title, category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['allData'] });
    },
  });
}

export function useCompleteTask() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.completeTask(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useAddExpense() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ amount, category, description }: { amount: number; category: string; description: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addExpense(amount, category, description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['allData'] });
    },
  });
}

export function useGetExpensesByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Expense[]>({
    queryKey: ['expenses', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getExpensesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetGoal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ category, targetAmount, startDate, endDate }: { category: string; targetAmount: number; startDate: bigint; endDate: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.setGoal(category, targetAmount, startDate, endDate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });
}
