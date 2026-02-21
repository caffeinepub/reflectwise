import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface JournalEntry {
    content: string;
    date: Time;
    moodScore: bigint;
}
export interface Expense {
    id: bigint;
    date: Time;
    description: string;
    category: string;
    amount: number;
}
export interface backendInterface {
    addExpense(amount: number, category: string, description: string): Promise<void>;
    addJournalEntry(content: string, moodScore: bigint): Promise<void>;
    addTask(title: string, category: string): Promise<void>;
    completeTask(id: bigint): Promise<boolean>;
    getExpensesByCategory(category: string): Promise<Array<Expense>>;
    getJournalEntryByDay(date: Time): Promise<JournalEntry | null>;
    setGoal(category: string, targetAmount: number, startDate: Time, endDate: Time): Promise<void>;
}
