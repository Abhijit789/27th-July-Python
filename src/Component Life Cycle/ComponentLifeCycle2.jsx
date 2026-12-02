import { useEffect, useState } from "react";

const ComponentLifeCycle2 = () => {
    let baseURL='https://jsonplaceholder.typicode.com/users';
    let [id,setId]=useState(1)
    let[user,setUser]=useState({})
    async function getUser(){
        let resp=await fetch(`${baseURL}/${id}`);
        let data=await resp.json();
        setUser(data);
    }

    useEffect(()=>{
        getUser()
    },[id])

  return (
    <>
     <pre>{JSON.stringify(user)}</pre>
     <button onClick={()=>{setId(prevId=>prevId+1)}}>Change Profile</button>
    </>
  )
}

export default ComponentLifeCycle2