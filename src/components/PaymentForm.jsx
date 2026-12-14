import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { apiUrl, getMpesaMessage } from "@/lib/utils"
import { useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useState } from "react"
import { toast } from "sonner"




export function PaymentForm() {

  const [phone,setPhone] =useState("254745020712")
  const[amount,setAmount] = useState("1")
  const [isLoading,setIsLoading] =useState(false)
  const[error,setError] = useState("")
  const [open,setOpen] = useState(false)
const queryClient = useQueryClient()

  async function paymentConfirmation(checkoutRequestID){
    console.log(checkoutRequestID);
    
    let attempts= 0
    const interval = setInterval(async()=>{

      attempts++
      try {
        // console.log(attempts)

        const response = await axios.get(`${apiUrl}/payments/${checkoutRequestID}`)
        const data = response.data
        console.log(data);

        if(data.success){
          clearInterval(interval)
          setIsLoading(false)
          setError("")
          queryClient.invalidateQueries({queryKey:["transactions"]})
          const resultCode = data?.payment?.ResultCode
          const resultDesc = data?.payment?.ResultDesc

          const message = getMpesaMessage(resultCode,resultDesc)
          if(resultCode === 0){
            toast.success(message)
            setOpen(false)
          }else{

            setError(message)
          }

          return

        }

        if(!data.success && attempts >=30){

          clearInterval(interval)
          const resultCode = data?.payment?.ResultCode
          const resultDesc = data?.payment?.ResultDesc
          const message = getMpesaMessage(resultCode,resultDesc)
          setError(message)
          return 
        }

        if(attempts>=30){
          clearInterval(interval)
          setError("payment confirmation is taking longer than expected")
          return
        }




        
        
      } catch (error) {
        console.error(error.message);
        setIsLoading(false)
        
      }

    },2000)

    
  }

  async function handlePayment(e){

    e.preventDefault()

    try {
      setIsLoading(true)
      setError("")
    if(!phone || !amount) return;

    const response=await axios.post(`${apiUrl}/stkpush`,{
      phone,
      amount: Number(amount)
    })

    const data = response.data

    console.log(data);

    paymentConfirmation(data.data.CheckoutRequestID)

    // setOpen(false)
    


      
    } catch (err) {
      console.error(err)
      setIsLoading(false)
    }
    

  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">make payment</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>make payment</DialogTitle>
       
          </DialogHeader>
      <form id="make-payment" onSubmit={handlePayment}>
          <FieldGroup>
            <Field>
              <Label htmlFor="phone">phone number</Label>
              <Input id="phone" name="phone"  value={phone} onChange={e=>setPhone(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" name="amount" value={amount} onChange={e=>setAmount(e.target.value)}  />
            </Field>
          </FieldGroup>
          {error && <p className="text-red-500">{error}</p>}
      </form>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isLoading} form="make-payment">{isLoading ? "Processing..." : "Make Payment"}</Button>
          </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}
