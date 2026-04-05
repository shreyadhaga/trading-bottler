import type { ClientOrder } from "../types/orders"
import type { BlotterRow } from "../types/blotterRow"

export function flattenOrders(
  orders: ClientOrder[],
  expanded: Record<string, boolean>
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

    // stop if client collapsed
    if (!expanded[client.id]) return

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

      // stop if algo collapsed
      if (!expanded[algo.id]) return

      algo.marketOrders.forEach((mo) => {
        rows.push({
          id: mo.id,
          type: "market",

          parentId: algo.id,

          symbol: mo.symbol,
          side: mo.side,

          quantity: mo.quantity,
          doneQty: mo.quantity, // market orders assumed filled

          depth: 2
        })
      })

    })

  })

  return rows
}