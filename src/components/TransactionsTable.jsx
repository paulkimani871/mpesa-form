import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useTransactions } from "@/hooks/useTransactions"

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
]

export function TransactionsTable() {
  const{transactions}=useTransactions()
  console.log(transactions)
  return (
    <Table>
      <TableCaption>A list of your recent transactions.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Mpesa REceipt Number</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Phone NUmber</TableHead>
          <TableHead className="text-right">Transaction Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions?.map((transaction) => (
          <TableRow key={transaction.MpesaReceiptNumber}>
            <TableCell className="font-medium">{transaction.MpesaReceiptNumber}</TableCell>
            <TableCell>{transaction.Amount}</TableCell>
            <TableCell>{transaction.PhoneNumber}</TableCell>
            <TableCell className="text-right">{transaction.TransactionDate}</TableCell>
          </TableRow>
          
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">Kshs. {transactions?.reduce((acc, t)=>acc + t.Amount,0)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
