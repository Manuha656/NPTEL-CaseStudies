import { useReducer } from "react";
import type { BudgetState, BudgetAction, ConversionRates } from "../types/budget";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";

const conversionRates: ConversionRates = {
  USD_TO_EUR: 0.9,
  EUR_TO_USD: 1.1,
};

const initialState: BudgetState = {
  income: [],
  expenses: [],
  baseCurrency: "USD",
};

function reducer(state: BudgetState, action: BudgetAction): BudgetState {
  switch (action.type) {
    case "addIncome":
      return {
        ...state,
        income: [...state.income, action.payload],
      };

    case "addExpense": {
      const totalIncome = state.income.reduce((sum, i) => sum + i.amount, 0);
      const totalExpenses = state.expenses.reduce((sum, e) => sum + e.amount, 0);

      const availableBalance = totalIncome - totalExpenses;

      if (action.payload.amount > availableBalance) {
        alert("Cannot allow negative balance!");
        return state;
      }

      return {
        ...state,
        expenses: [...state.expenses, action.payload],
      };
    }

    case "setBaseCurrency":
      return {
        ...state,
        baseCurrency: action.currency,
      };

    default:
      return state;
  }
}

export default function BudgetTracker() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const convert = (
    amount: number,
    from: "USD" | "EUR",
    to: "USD" | "EUR"
  ): number => {
    if (from === to) return amount;
    if (from === "USD" && to === "EUR")
      return amount * conversionRates.USD_TO_EUR;
    if (from === "EUR" && to === "USD")
      return amount * conversionRates.EUR_TO_USD;
    return amount;
  };

  const totalIncome = state.income.reduce(
    (sum, i) =>
      sum + convert(i.amount, i.currency, state.baseCurrency),
    0
  );

  const totalExpenses = state.expenses.reduce(
    (sum, e) =>
      sum + convert(e.amount, e.currency, state.baseCurrency),
    0
  );

  const netBalance = totalIncome - totalExpenses;

  return (
    <div>
      <h2>Budget Tracker</h2>

      <button
        onClick={() =>
          dispatch({ type: "setBaseCurrency", currency: "USD" })
        }
      >
        View in USD
      </button>

      <button
        onClick={() =>
          dispatch({ type: "setBaseCurrency", currency: "EUR" })
        }
      >
        View in EUR
      </button>

      <h3>
        Net Balance: {netBalance.toFixed(2)} {state.baseCurrency}
      </h3>

      <TransactionForm
        onSubmit={(amount, currency, type) => {
          const entry = {
            id: Math.random().toString(),
            amount,
            currency,
            date: new Date(),
          };

          if (type === "income") {
            dispatch({ type: "addIncome", payload: entry });
          } else {
            dispatch({ type: "addExpense", payload: entry });
          }
        }}
      />

      <h4>Income</h4>
      <TransactionList
        transactions={state.income}
        onSelect={(id) => console.log("Selected income:", id)}
      />

      <h4>Expenses</h4>
      <TransactionList
        transactions={state.expenses}
        onSelect={(id) => console.log("Selected expense:", id)}
      />
    </div>
  );
}
