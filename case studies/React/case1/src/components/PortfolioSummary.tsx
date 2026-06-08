import type { Asset } from '../types/Asset'

interface Props {
  assets: Asset[]
}

export default function PortfolioSummary({ assets }: Props) {
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0)
  const avgChange =
    assets.length === 0
      ? 0
      : assets.reduce((sum, a) => sum + a.change, 0) / assets.length

  return (
    <div>
      <h3>Summary</h3>
      <p>Total Value: ${totalValue}</p>
      <p>Average Change: {avgChange.toFixed(2)}%</p>
    </div>
  )
}
