import { useRef, useMemo, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useBlotterStore } from "../store/bottlerStore";
import { flattenOrders } from "../data/flattenOrders";

export function BlotterTable() {
  const [widths, setWidths] = useState([200, 100, 120, 120, 100]);
  const parentRef = useRef<HTMLDivElement>(null);

  const orders = useBlotterStore((s) => s.orders);
  const selected = useBlotterStore((s) => s.selectedId);
  const setSelected = useBlotterStore((s) => s.setSelected);

  const expanded = useBlotterStore((s) => s.expanded);
  const toggleExpanded = useBlotterStore((s) => s.toggleExpanded);

  const sortKey = useBlotterStore((s) => s.sortKey);
  const sortDir = useBlotterStore((s) => s.sortDir);
  const setSort = useBlotterStore((s) => s.setSort);

  const rows = useMemo(() => {
    const r = flattenOrders(orders, expanded);

    if (!sortKey) return r;

    return [...r].sort((a, b) => {
      let av: number | string = 0;
      let bv: number | string = 0;

      if (sortKey === "fill") {
        av = a.quantity === 0 ? 0 : a.doneQty / a.quantity;
        bv = b.quantity === 0 ? 0 : b.doneQty / b.quantity;
      } else {
        av = a[sortKey];
        bv = b[sortKey];
      }

      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [orders, expanded, sortKey, sortDir]);

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 36,
    overscan: 10,
  });

  const startResize = (index: number, startX: number) => {
    const startWidth = widths[index];

    const onMove = (e: MouseEvent) => {
      const delta = e.clientX - startX;

      setWidths((w) => {
        const next = [...w];
        next[index] = Math.max(60, startWidth + delta);
        return next;
      });
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  return (
    <div>
      {/* HEADER */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "white",
          display: "grid",
          gridTemplateColumns: widths.map((w) => `${w}px`).join(" "),
          padding: 8,
          fontWeight: 700,
          borderBottom: "2px solid #ccc",
        }}
      >
        {/* Symbol */}
        <div style={{ position: "relative" }} onClick={() => setSort("symbol")}>
          Symbol {sortKey === "symbol" && (sortDir === "asc" ? "↑" : "↓")}
          <div
            onMouseDown={(e) => startResize(0, e.clientX)}
            style={resizeHandle}
          />
        </div>

        {/* Side */}
        <div style={{ position: "relative" }}>
          Side
          <div
            onMouseDown={(e) => startResize(1, e.clientX)}
            style={resizeHandle}
          />
        </div>

        {/* Quantity */}
        <div
          style={{ position: "relative" }}
          onClick={() => setSort("quantity")}
        >
          Quantity {sortKey === "quantity" && (sortDir === "asc" ? "↑" : "↓")}
          <div
            onMouseDown={(e) => startResize(2, e.clientX)}
            style={resizeHandle}
          />
        </div>

        {/* Done */}
        <div
          style={{ position: "relative" }}
          onClick={() => setSort("doneQty")}
        >
          Done {sortKey === "doneQty" && (sortDir === "asc" ? "↑" : "↓")}
          <div
            onMouseDown={(e) => startResize(3, e.clientX)}
            style={resizeHandle}
          />
        </div>

        {/* Fill */}
        <div style={{ position: "relative" }} onClick={() => setSort("fill")}>
          Fill % {sortKey === "fill" && (sortDir === "asc" ? "↑" : "↓")}
          <div
            onMouseDown={(e) => startResize(4, e.clientX)}
            style={resizeHandle}
          />
        </div>
      </div>

      {/* BODY */}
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

                  if (row.type === "client" || row.type === "algo") {
                    toggleExpanded(row.id);
                  }
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: 36,
                  transform: `translateY(${virtualRow.start}px)`,

                  display: "grid",
                  gridTemplateColumns: widths.map((w) => `${w}px`).join(" "),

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

const resizeHandle = {
  position: "absolute" as const,
  right: -2,
  top: 0,
  bottom: 0,
  width: 6,
  cursor: "col-resize",
  zIndex: 20
};