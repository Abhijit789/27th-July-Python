import { useState } from "react"
import { menuItems } from "../menu"

function Menu() {
    let menuItem=menuItems
    let[menu,setMenu]=useState(menuItem);
    console.log(menuItem);
    let [filMenu,setFilMenu]=useState(menu)

    let [cat,setCat]=useState([
        "Breakfast",
        "Lunch",
        "Snacks",
        "Timepass",
        "Dinner"
    ])

    function filterMenu(cat){
        let menuFilter=menu.filter(cMenu=>{
            // console.log(cMenu);
            
            return cMenu.category==cat
        })
       setFilMenu(menuFilter)
        console.log("filter data",menuFilter);
        
    }
    
    return (
        <>
            <div className="container-fluid my-2">
                <nav className="navbar navbar-expand bg-warning p-3 d-flex justify-content-around">
                    {/* <button className="btn btn-primary">Breakfast</button>
                    <button className="btn btn-primary">Lunch</button>
                    <button className="btn btn-primary">Snacks</button>
                    <button className="btn btn-primary">Timepass</button>
                    <button className="btn btn-primary">Dinner</button> */}
                    {
                        cat.map(cCat=>{
                             return <button className="btn btn-primary" onClick={()=>{filterMenu(cCat)}}>{cCat.toUpperCase()}</button>
                        })
                    }
                </nav>
                <section className="row my-4 d-flex justify-content-around gap-3">
                    
                        {
                            filMenu.map(menu=>{

                                return <div className="col-5 flex-wrap">
                                
                                <div className="card">
                            <div className="card-header">
                                
                                <div className="card-title">Menu Items</div>
                            </div>
                            <div className="card-body d-flex justify-content-around">
                                <img className="card-img fluid-img" style={{height:"150px", width:"150px"}} src={menu.image}/>
                                
                                
                                <ul className="list-group">
                                    <li className="list-group-item">Dish Name : {menu.name}</li>
                                    <li className="list-group-item">Price : {menu.price}</li>
                                    <li className="list-group-item">Cat : {menu.category}</li>
                                </ul>
                            </div>
                            
                        </div>
                        </div>
                            })
                        }
                    
                    
                </section>
            </div>
        </>
    )
}

export default Menu