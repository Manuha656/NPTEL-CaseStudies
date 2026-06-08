import React from "react";

interface Props {
  onSubmit: (
    amount: number,
    currency: "USD" | "EUR",
    type: "income" | "expense"
  ) => void;
}

interface State {
  amount: string;
  currency: "USD" | "EUR";
  type: "income" | "expense";
}

export default class TransactionForm extends React.Component<Props, State> {
  state: State = {
    amount: "",
    currency: "USD",
    type: "income",
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    this.props.onSubmit(
      Number(this.state.amount),
      this.state.currency,
      this.state.type
    );

    // reset form
    this.setState({
      amount: "",
      currency: "USD",
      type: "income",
    });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="number"
          value={this.state.amount}
          onChange={(e) => this.setState({ amount: e.target.value })}
          placeholder="Amount"
        />

        <select
          value={this.state.currency}
          onChange={(e) =>
            this.setState({ currency: e.target.value as "USD" | "EUR" })
          }
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>

        <select
          value={this.state.type}
          onChange={(e) =>
            this.setState({ type: e.target.value as "income" | "expense" })
          }
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">Add Transaction</button>
      </form>
    );
  }
}
