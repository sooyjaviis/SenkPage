import { useState } from "react"
import { sendRequest } from "../services/api"

export default function ContactForm(){

const [form,setForm] = useState({

name:"",
email:"",
message:""

})

const handleSubmit = async (e)=>{

e.preventDefault()

await sendRequest(form)

alert("Mensaje enviado")

}

return(

<form
onSubmit={handleSubmit}
className="flex flex-col gap-4 max-w-md mx-auto"
>

<input
placeholder="Name"
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<input
placeholder="Email"
onChange={(e)=>setForm({...form,email:e.target.value})}
/>

<textarea
placeholder="Message"
onChange={(e)=>setForm({...form,message:e.target.value})}
/>

<button className="bg-black text-white p-3">

Send

</button>

</form>

)

}