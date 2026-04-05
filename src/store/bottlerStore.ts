import { create } from "zustand"
import { generateOrders } from "../data/generateOrders"
import type { ClientOrder } from "../types/orders"

interface BlotterState {
  orders: ClientOrder[]
  selectedId?: string

  setSelected: (id: string) => void
}

export const useBlotterStore = create<BlotterState>((set) => ({
  orders: generateOrders(100),

  selectedId: undefined,

  setSelected: (id) =>
    set({
      selectedId: id
    })
}))