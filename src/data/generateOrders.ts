import { faker } from "@faker-js/faker"
import type { ClientOrder } from "../types/orders"

const symbols = ["RELIANCE", "TCS", "INFY"] as const
const sides = ["BUY", "SELL", "SHORT"] as const
const states = ["New", "Partial", "Filled", "Rejected"] as const

export function generateOrders(count = 50): ClientOrder[] {
  return Array.from({ length: count }).map(() => {
    const clientQty = faker.number.int({ min: 5000, max: 20000 })

    const algos = Array.from({
      length: faker.number.int({ min: 1, max: 3 })
    }).map(() => {

      const algoQty = faker.number.int({
        min: 1000,
        max: clientQty
      })

      const marketOrders = Array.from({
        length: faker.number.int({ min: 10, max: 40 })
      }).map(() => ({
        id: faker.string.uuid(),
        parentAlgoId: "",

        symbol: faker.helpers.arrayElement(symbols),
        side: faker.helpers.arrayElement(sides),

        quantity: faker.number.int({ min: 100, max: 500 }),
        price: faker.number.float({ min: 1000, max: 3000 }),

        state: faker.helpers.arrayElement(states)
      }))

      return {
        id: faker.string.uuid(),
        parentClientId: "",
        algo: "VWAP",

        quantity: algoQty,
        doneQty: 0,

        marketOrders
      }
    })

    return {
      id: faker.string.uuid(),

      symbol: faker.helpers.arrayElement(symbols),
      side: faker.helpers.arrayElement(sides),

      quantity: clientQty,
      doneQty: 0,

      algos
    }
  })
}