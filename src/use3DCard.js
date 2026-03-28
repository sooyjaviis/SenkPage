import { useRef } from "react";

export default function use3DCard(){

const ref = useRef()

const handleMouseMove = (e)=>{

const card = ref.current
const rect = card.getBoundingClientRect()

const x = e.clientX - rect.left
const y = e.clientY - rect.top

const centerX = rect.width/2
const centerY = rect.height/2

const rotateX = (y-centerY)/20
const rotateY = (centerX-x)/20

card.style.transform =
`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`

}

const handleLeave = ()=>{

ref.current.style.transform = "rotateX(0) rotateY(0)"

}

return {ref,handleMouseMove,handleLeave}

}