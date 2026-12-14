import { PaymentForm } from "./components/PaymentForm"
import { TransactionsTable } from "./components/TransactionsTable"


function App() {
  return (
    <div className="w-full h-screen p-3">
        <PaymentForm/>
        <TransactionsTable/>
    </div>
  )
}

export default App