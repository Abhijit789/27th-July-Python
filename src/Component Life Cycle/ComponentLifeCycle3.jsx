import { useEffect, useState } from "react"

function ComponentLifeCycle3() {
    let[count,setCount]=useState(0)
   useEffect(()=>{
    // let count=0;
    let counter=setInterval(()=>{
        setCount(prev=>prev+1)
    },1000)
    console.log(count);
    return ()=>{
        clearInterval(counter)
    }
   
   })
  return (
    <>
    <h1>Count :{count}</h1>
    </>
  )
}

export default ComponentLifeCycle3