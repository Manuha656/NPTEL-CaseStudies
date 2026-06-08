import React from 'react'
import type { Asset } from '../types/Asset'

interface Props {
  onAdd: (asset: Asset) => void
}

interface State {
  name: string
  symbol: string
  value: string
  change: string
}

export default class AssetForm extends React.Component<Props, State> {
  state: State = { name: '', symbol: '', value: '', change: '' }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as Pick<State, keyof State>)
  }

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    this.props.onAdd({
      name: this.state.name,
      symbol: this.state.symbol,
      value: Number(this.state.value),
      change: Number(this.state.change)
    })

    this.setState({ name: '', symbol: '', value: '', change: '' })
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input name="name" value={this.state.name} onChange={this.handleChange} />
        <input name="symbol" value={this.state.symbol} onChange={this.handleChange} />
        <input name="value" value={this.state.value} onChange={this.handleChange} />
        <input name="change" value={this.state.change} onChange={this.handleChange} />
        <button>Add Asset</button>
      </form>
    )
  }
}
