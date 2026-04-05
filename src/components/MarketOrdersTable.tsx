import { useBlotterStore } from "../store/bottlerStore";
import type { MarketOrder } from "../types/orders";

export function MarketOrdersTable() {
  const orders = useBlotterStore((s) => s.orders);
  const selectedId = useBlotterStore((s) => s.selectedId);

  if (!selectedId) {
    return (
      <div style={{ padding: 12, color: "#777" }}>
        Select a client or algo to view market orders
      </div>
    );
  }

  const selectedAlgo = orders
    .flatMap((c) => c.algos)
    .find((a) => a.id === selectedId);

  const selectedClient = orders.find((c) => c.id === selectedId);

  let marketOrders: MarketOrder[] = [];

  if (selectedAlgo) {
    marketOrders = selectedAlgo.marketOrders;
  }

  if (selectedClient) {
    marketOrders = selectedClient.algos.flatMap((a) => a.marketOrders);
  }

  if (marketOrders.length === 0) {
    return <div style={{ padding: 12, color: "#777" }}>No market orders</div>;
  }

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "120px 80px 120px 120px 80px",
          fontWeight: 600,
          padding: 8,
          borderBottom: "2px solid #ccc",
          background: "white",
          position: "sticky",
          top: 0,
          zIndex: 5,
        }}
      >
        <div>Symbol</div>
        <div>Side</div>
        <div>Quantity</div>
        <div>Price</div>
        <div>Fill %</div>
      </div>

      {/* ROWS */}
      <div style={{ overflow: "auto" }}>
        {marketOrders.map((m, i) => {
          const fill = Math.round(((m.doneQty ?? 0) / (m.quantity || 1)) * 100);

          return (
            <div
              key={m.id}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 80px 120px 120px 80px",
                padding: 8,
                borderBottom: "1px solid #eee",
                background: i % 2 ? "#fafafa" : "white",
                alignItems: "center",
                fontSize: 13,
              }}
            >
              <div>{m.symbol}</div>
              <div>{m.side}</div>
              <div>{m.quantity}</div>
              <div>{m.price}</div>
              <div>{fill}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
