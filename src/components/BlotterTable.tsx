import { useBlotterStore } from "../store/bottlerStore"

export function BlotterTable() {
  const orders = useBlotterStore((s) => s.orders)
  const setSelected = useBlotterStore((s) => s.setSelected)
  const selected = useBlotterStore((s) => s.selectedId)

  return (
    <div>
      {orders.map((client) => (
        <div key={client.id}>
          
          <div
            onClick={() => setSelected(client.id)}
            style={{
              padding: 8,
              background: selected === client.id ? "#eee" : "white",
              borderBottom: "1px solid #ddd",
              fontWeight: 600
            }}
          >
            {client.symbol} {client.side} {client.quantity}
          </div>

          {client.algos.map((algo) => (
            <div
              key={algo.id}
              onClick={() => setSelected(algo.id)}
              style={{
                padding: 8,
                paddingLeft: 24,
                background: selected === algo.id ? "#f5f5f5" : "white",
                borderBottom: "1px solid #eee"
              }}
            >
              {algo.algo} {algo.quantity}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}