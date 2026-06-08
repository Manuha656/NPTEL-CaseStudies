import type { IncomeEntry, ExpenseEntry } from "../types/transactions";

type Transaction = IncomeEntry | ExpenseEntry;

interface Props {
  transactions: readonly Transaction[];
  onSelect: (id: string) => void;
}

export default function TransactionList({ transactions, onSelect }: Props) {
  return (
    <ul>
      {transactions.map((tx) => (
        <li key={tx.id} onClick={() => onSelect(tx.id)}>
          {tx.amount} {tx.currency} - {tx.date.toLocaleDateString()}
        </li>
      ))}
    </ul>
  );
}
