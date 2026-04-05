export type OrderSide = "BUY" | "SELL" | "SHORT"

export type OrderState =
  | "New"
  | "Partial"
  | "Filled"
  | "Rejected"

export interface MarketOrder {
  id: string
  parentAlgoId: string

  symbol: string
  side: OrderSide

  quantity: number
  price: number

  state: OrderState
}

export interface AlgoOrder {
  id: string
  parentClientId: string

  algo: string

  quantity: number
  doneQty: number

  marketOrders: MarketOrder[]
}

export interface ClientOrder {
  id: string

  symbol: string
  side: OrderSide

  quantity: number
  doneQty: number

  algos: AlgoOrder[]
}