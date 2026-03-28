import Counter from "./Counter"

export default function MetricCard({value,label}){

return(

<div className="text-center">

<h3 className="text-4xl font-bold">

<Counter value={value}/>

</h3>

<p>{label}</p>

</div>

)

}