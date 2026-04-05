import { create } from "zustand"
import type { ClientOrder } from "../types/orders"

type State = {
  orders: ClientOrder[]
  selectedId?: string

  expanded: Record<string, boolean>

  setOrders: (orders: ClientOrder[]) => void
  setSelected: (id: string) => void
  toggleExpanded: (id: string) => void
}

export const useBlotterStore = create<State>((set) => ({
  orders: [],
  expanded: {},

  setOrders: (orders) => set({ orders }),

  setSelected: (id) => set({ selectedId: id }),

  toggleExpanded: (id) =>
    set((s) => ({
      expanded: {
        ...s.expanded,
        [id]: !s.expanded[id]
      }
    }))
}))