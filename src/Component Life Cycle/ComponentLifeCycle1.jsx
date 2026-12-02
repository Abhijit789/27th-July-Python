import { useEffect, useState } from "react"

function ComponentLifeCycle1() {
    
    let[count,setCount]=useState(0);
    function increment(){
        setCount(prevCount=>prevCount+1)
    }
    let[count2,setCount2]=useState(0);
    function increment2(){
        setCount2(prevCount=>prevCount+1)
    }
    useEffect(()=>{
        console.log("It will render for every updated and chnage / Unnessesary rendering");
        
    })

    // Mounting Phase
   useEffect(()=>{
     console.log("Mounting Phase",count);
     
   },[])

//    Updating Phase
   useEffect(()=>{
    console.log("Updating Phase Count1",count);
    
   },[count])

   useEffect(()=>{
    console.log("Updating Phase Count2",count2);
    
   },[count2])
    return (
    <>
     <button className="btn btn-primary" onClick={increment}>Count1 -{count}</button>
     <button className="btn btn-warning" onClick={increment2}>Count2 -{count2}</button>
    </>
  )
}

export default ComponentLifeCycle1