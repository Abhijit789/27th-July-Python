import { useReducer } from "react";

let initialState = {count:0};

function counterReducer(state, action) {
    switch (action.type) {
        case "Increment": {

            //  return state.count+action.payload
            return {
                ...state,
                count:state.count+action.payload
            
                
            }
            
        }
        case "Decrement":
            // {
            // return state.count -action.payload;
            // }
            return {
                ...state,
                count:state.count-action.payload
            }
        case "Reset":
            {
                return initialState;
            }
        default :
        {
            return "invalid action"
        }
    }
}
function CounterApplication() {
    let[count,dispatch]=useReducer(counterReducer,initialState);
    console.log(count.count);

    function increment(){
        dispatch({type:"Increment",payload:10})
    }

    function decrement(){
        dispatch({type:"Decrement",payload:20})
    }
    
    return (
        <>
        <div className="container m-3">
          <h3>Count : {count.count}</h3>
          <button className="btn btn-warning" onClick={increment}>Increment</button>
          <button className="btn btn-warning" onClick={decrement} disabled={count.count>0?false:true}>Decrement</button>
        </div>
        </>
    )
}

export default CounterApplication