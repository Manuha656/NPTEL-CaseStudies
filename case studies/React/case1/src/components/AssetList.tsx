import type { Asset } from '../types/Asset'

interface Props {
  assets: Asset[]
  onRemove: (symbol: string) => void
}

export default function AssetList({ assets, onRemove }: Props) {
  return (
    <ul>
      {assets.map(a => (
        <li key={a.symbol}>
          {a.name} ({a.symbol}) — ${a.value} ({a.change}%)
          <button onClick={() => onRemove(a.symbol)}>Remove</button>
        </li>
      ))}
    </ul>
  )
}
