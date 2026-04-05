import { useBlotterStore } from "../store/bottlerStore";
import { flattenOrders } from "../data/flattenOrders";

export function BlotterTable() {
  const orders = useBlotterStore((s) => s.orders);
  const selected = useBlotterStore((s) => s.selectedId);
  const setSelected = useBlotterStore((s) => s.setSelected);

  const rows = flattenOrders(orders);

  return (
    <div>
      {/* header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "200px 100px 120px 120px 100px",
          padding: 8,
          fontWeight: 700,
          borderBottom: "2px solid #ccc",
        }}
      >
        <div>Symbol</div>
        <div>Side</div>
        <div>Quantity</div>
        <div>Done</div>
        <div>Fill %</div>
      </div>

      {rows.map((row) => {
        const fill =
          row.quantity === 0
            ? 0
            : Math.round((row.doneQty / row.quantity) * 100);

        return (
          <div
            key={row.id}
            onClick={() => setSelected(row.id)}
            style={{
              display: "grid",
              gridTemplateColumns: "200px 100px 120px 120px 100px",
              padding: 8,
              paddingLeft: row.depth * 20 + 8,
              background: selected === row.id ? "#eee" : "white",
              borderBottom: "1px solid #eee",
              fontWeight: row.type === "client" ? 600 : 400,
            }}
          >
            <div>{row.symbol}</div>
            <div>{row.side}</div>
            <div>{row.quantity}</div>
            <div>{row.doneQty}</div>
            <div>{fill}%</div>
          </div>
        );
      })}
    </div>
  );
}
