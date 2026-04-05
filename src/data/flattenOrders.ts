import type { ClientOrder } from "../types/orders"
import type { BlotterRow } from "../types/blotterRow"

export function flattenOrders(
  orders: ClientOrder[]
): BlotterRow[] {

  const rows: BlotterRow[] = []

  orders.forEach((client) => {

    rows.push({
      id: client.id,
      type: "client",

      symbol: client.symbol,
      side: client.side,

      quantity: client.quantity,
      doneQty: client.doneQty,

      depth: 0
    })

    client.algos.forEach((algo) => {
      rows.push({
        id: algo.id,
        type: "algo",

        parentId: client.id,

        symbol: client.symbol,
        side: client.side,

        quantity: algo.quantity,
        doneQty: algo.doneQty,

        depth: 1
      })
    })
  })

  return rows
}