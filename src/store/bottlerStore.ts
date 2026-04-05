import { create } from "zustand"
import type { ClientOrder } from "../types/orders"

type SortKey = "symbol" | "quantity" | "doneQty" | "fill"

type State = {
  orders: ClientOrder[]
  selectedId?: string

  expanded: Record<string, boolean>

  sortKey?: SortKey
  sortDir: "asc" | "desc"

  setOrders: (orders: ClientOrder[]) => void
  setSelected: (id: string) => void
  toggleExpanded: (id: string) => void

  setSort: (key: SortKey) => void
}

export const useBlotterStore = create<State>((set) => ({
  orders: [],
  expanded: {},

  sortKey: undefined,
  sortDir: "asc",

  setOrders: (orders) => set({ orders }),

  setSelected: (id) => set({ selectedId: id }),

  toggleExpanded: (id) =>
    set((s) => ({
      expanded: {
        ...s.expanded,
        [id]: !s.expanded[id]
      }
    })),

  setSort: (key) =>
    set((s) => ({
      sortKey: key,
      sortDir:
        s.sortKey === key && s.sortDir === "asc"
          ? "desc"
          : "asc"
    }))
}))