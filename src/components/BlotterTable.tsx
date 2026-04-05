import { useRef, useMemo } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useBlotterStore } from "../store/bottlerStore";
import { flattenOrders } from "../data/flattenOrders";

export function BlotterTable() {
  const parentRef = useRef<HTMLDivElement>(null);

  const orders = useBlotterStore((s) => s.orders);
  const selected = useBlotterStore((s) => s.selectedId);
  const setSelected = useBlotterStore((s) => s.setSelected);

  const expanded = useBlotterStore((s) => s.expanded);
  const toggleExpanded = useBlotterStore((s) => s.toggleExpanded);

  const rows = useMemo(
    () => flattenOrders(orders, expanded),
    [orders, expanded],
  );

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 36,
    overscan: 10,
  });

  return (
    <div>
      {/* header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,

          background: "white",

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

      <div
        ref={parentRef}
        style={{
          height: 500,
          overflow: "auto",
        }}
      >
        <div
          style={{
            height: virtualizer.getTotalSize(),
            position: "relative",
          }}
        >
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const row = rows[virtualRow.index];

            const fill =
              row.quantity === 0
                ? 0
                : Math.round((row.doneQty / row.quantity) * 100);

            const isExpanded = expanded[row.id];

            return (
              <div
                key={row.id}
                onClick={() => {
                  setSelected(row.id);
                  toggleExpanded(row.id);
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: 36,
                  transform: `translateY(${virtualRow.start}px)`,

                  display: "grid",
                  gridTemplateColumns: "200px 100px 120px 120px 100px",
                  alignItems: "center",

                  padding: 8,
                  paddingLeft: row.depth * 20 + 8,

                  background: selected === row.id ? "#eee" : "white",
                  borderBottom: "1px solid #eee",

                  fontWeight: row.type === "client" ? 600 : 400,
                  cursor: "pointer",
                }}
              >
                <div>
                  {row.depth > 0 && " ".repeat(row.depth * 2)}
                  {row.type !== "market" && (
                    <span style={{ marginRight: 6 }}>
                      {isExpanded ? "▼" : "▶"}
                    </span>
                  )}
                  {row.symbol}
                </div>

                <div>{row.side}</div>
                <div>{row.quantity}</div>
                <div>{row.doneQty}</div>
                <div>{fill}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
