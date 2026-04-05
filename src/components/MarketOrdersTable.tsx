import { useBlotterStore } from "../store/bottlerStore"
import type { MarketOrder } from "../types/orders"

export function MarketOrdersTable() {
  const orders = useBlotterStore((s) => s.orders)
  const selectedId = useBlotterStore((s) => s.selectedId)

  if (!selectedId) {
    return <div style={{ padding: 8 }}>Select a row</div>
  }

  const selectedAlgo = orders
    .flatMap((c) => c.algos)
    .find((a) => a.id === selectedId)

  const selectedClient = orders.find((c) => c.id === selectedId)

  let marketOrders: MarketOrder[] = []

  if (selectedAlgo) {
    marketOrders = selectedAlgo.marketOrders
  }

  if (selectedClient) {
    marketOrders = selectedClient.algos.flatMap(
      (a) => a.marketOrders
    )
  }

  return (
    <div>
      {marketOrders.map((m) => (
        <div key={m.id}>
          {m.symbol} {m.side} {m.quantity} @ {m.price}
        </div>
      ))}
    </div>
  )
}