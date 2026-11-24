import {
  useState,
  type ChangeEvent,
  // useEffect 
} from 'react'
import BillingDashboard from './components/BillingDashboard'
import { initialInvoices } from './store/Invoice'
import './App.css'

function App() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [invoices, setInvoices] = useState(initialInvoices)

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const changeHandler = (_e: ChangeEvent<HTMLInputElement>) => {
    // Filtering is handled inside BillingDashboard;
  }

  return (
    <>
      <BillingDashboard invoices={invoices} changeHandler={changeHandler}/>
    </>
  )
}

export default App
