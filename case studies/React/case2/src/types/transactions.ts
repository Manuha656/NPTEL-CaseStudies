export interface IncomeEntry {
  id: string;
  amount: number;
  currency: "USD" | "EUR";
  date: Date;
}

export interface ExpenseEntry {
  id: string;
  amount: number;
  currency: "USD" | "EUR";
  date: Date;
}
