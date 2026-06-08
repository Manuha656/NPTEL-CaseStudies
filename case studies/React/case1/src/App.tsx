import { useReducer } from 'react'
import type { Asset } from './types/Asset'
import AssetList from './components/AssetList'
import AssetForm from './components/AssetForm'
import AssetEditor from './components/AssetEditor'
import PortfolioSummary from './components/PortfolioSummary'

interface PortfolioState {
  assets: Asset[]
}

type PortfolioAction =
  | { type: 'add'; asset: Asset }
  | { type: 'remove'; symbol: string }
  | { type: 'update'; asset: Asset }

function reducer(state: PortfolioState, action: PortfolioAction): PortfolioState {
  switch (action.type) {
    case 'add':
      return { assets: [...state.assets, action.asset] }
    case 'remove':
      return { assets: state.assets.filter(a => a.symbol !== action.symbol) }
    case 'update':
      return {
        assets: state.assets.map(a =>
          a.symbol === action.asset.symbol ? action.asset : a
        )
      }
    default:
      return state
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { assets: [] })

  return (
    <div>
      <h1>Portfolio Manager</h1>

      <AssetForm onAdd={asset => dispatch({ type: 'add', asset })} />

      <AssetEditor onUpdate={asset => dispatch({ type: 'update', asset })} />

      <AssetList
        assets={state.assets}
        onRemove={symbol => dispatch({ type: 'remove', symbol })}
      />

      <PortfolioSummary assets={state.assets} />
    </div>
  )
}
