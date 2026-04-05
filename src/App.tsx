import { BlotterTable } from "./components/BlotterTable"
import { MarketOrdersTable } from "./components/MarketOrdersTable"

function App() {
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