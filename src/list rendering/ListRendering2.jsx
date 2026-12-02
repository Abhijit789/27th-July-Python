import { useEffect, useState } from "react"
import { menuItems } from "../../menu"

function ListRendering2() {
    let [menu,setMenu]=useState(menuItems);
    let baseUrl="https://jsonplaceholder.typicode.com/users";
    let [isLoading,setIsLoading]=useState(false);
    let[user,setUser]=useState([])
    async function getUser(){
        try{
            setIsLoading(true)
            let resp=await fetch(baseUrl);
            let data=await resp.json();
            setUser(data)
            setIsLoading(false)
        }catch{
            setIsLoading(false)
            console.log("error");
            }
    }

    useEffect(()=>{
    let apiDebouncing=setTimeout(()=>{
           
      getUser()
        },2000)
    return ()=>{
      clearTimeout(apiDebouncing)
    }
    },[])
  return (
    <>
     <div className="fluid-container bg-dark text-light">
           <div className="row d-flex flex-wrap justify-content-around gap-4">
              {
                isLoading?"...Loading":user.map(user=>{
                    return <div className="col-5 my-2">
                        <div className="card">
                            <div className="card-body d-flex flex-wrap justify-content-around align-items-center">
                                <div className="col-4">
                                    <img className="card-img" height={"150px"} width={"150px"} src={user.image} alt={user.name}/>
                                </div>
                                <div className="col-6">
                                    <ul className="list-group">
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic fw-bold me-2">Name :</span>{user.name}</li>
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic fw-bold me-2">Price :</span>{user.email}</li>
                                        <li className="list-group-item list-group-item-action"><span className="fst-italic fw-bold me-2">Category :</span>{user.phone}</li>
                                    </ul>
                                </div>
                                <div className="col-1 d-flex flex-column flex-wrap">
                                    <div className="btn btn-primary my-1">
                                        <i className="fa fa-pen"></i>
                                    </div>
                                    <div className="btn btn-warning my-1">
                                        <i className="fa fa-eye text-primary"></i>
                                    </div>
                                    <div className="btn btn-danger">
                                        <i className="fa fa-trash"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                })
              }
           </div>
     </div>
     
    </>
  )
}

export default ListRendering2