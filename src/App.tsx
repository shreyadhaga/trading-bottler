import { useEffect } from "react"
import { BlotterTable } from "./components/BlotterTable"
import { MarketOrdersTable } from "./components/MarketOrdersTable"
import { generateOrders } from "./data/generateOrders"
import { useBlotterStore } from "./store/bottlerStore"

function App() {
  const setOrders = useBlotterStore((s) => s.setOrders)

  useEffect(() => {
    const data = generateOrders(200)
    setOrders(data)
  }, [setOrders])

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <div
        style={{
          flex: 1,
          borderBottom: "2px solid #ccc",
          overflow: "auto"
        }}
      >
        <BlotterTable />
      </div>

      <div
        style={{
          flex: 1,
          overflow: "auto"
        }}
      >
        <MarketOrdersTable />
      </div>
    </div>
  )
}

export default App