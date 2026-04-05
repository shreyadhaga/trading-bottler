export type RowType = "client" | "algo" | "market"

export interface BlotterRow {
  id: string
  type: RowType

  parentId?: string

  symbol: string
  side: string

  quantity: number
  doneQty: number

  depth: number
}