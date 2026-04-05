import { useBlotterStore } from "../store/bottlerStore"
import { flattenOrders } from "../data/flattenOrders"

export function BlotterTable() {
  const orders = useBlotterStore((s) => s.orders)
  const selected = useBlotterStore((s) => s.selectedId)
  const setSelected = useBlotterStore((s) => s.setSelected)

  const rows = flattenOrders(orders)

  return (
    <div>
      {rows.map((row) => (
        <div
          key={row.id}
          onClick={() => setSelected(row.id)}
          style={{
            padding: 8,
            paddingLeft: row.depth * 20 + 8,
            background: selected === row.id ? "#eee" : "white",
            borderBottom: "1px solid #eee",
            fontWeight: row.type === "client" ? 600 : 400
          }}
        >
          {row.symbol} {row.side} {row.quantity}
        </div>
      ))}
    </div>
  )
}