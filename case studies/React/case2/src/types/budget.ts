import type { IncomeEntry, ExpenseEntry } from "./transactions";

export interface BudgetState {
  income: ReadonlyArray<IncomeEntry>;
  expenses: ReadonlyArray<ExpenseEntry>;
  baseCurrency: "USD" | "EUR";
}

export type BudgetAction =
  | { type: "addIncome"; payload: IncomeEntry }
  | { type: "addExpense"; payload: ExpenseEntry }
  | { type: "setBaseCurrency"; currency: "USD" | "EUR" };

export interface ConversionRates {
  USD_TO_EUR: number;
  EUR_TO_USD: number;
}
