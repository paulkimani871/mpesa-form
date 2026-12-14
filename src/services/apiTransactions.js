import { apiUrl } from "@/lib/utils"
import axios from "axios"

export async function  getTransactions (){
    try {
        const response =await axios.get(`${apiUrl}/transactions`)
        const data= response.data
        return data.transactions ||[]
        
    } catch (error) {
        console.error(error)
        return null
    }

}